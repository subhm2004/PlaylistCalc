import { YouTubeVideo, YouTubePlaylist } from '../types/youtube';
import { getCachedPlaylist, setCachedPlaylist } from './playlistCache';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export interface FetchPlaylistResult {
  playlist: YouTubePlaylist;
  fromCache: boolean;
  cachedAt?: number;
}

export interface FetchPlaylistOptions {
  forceRefresh?: boolean;
}

export class YouTubeApiError extends Error {
  constructor(
    message: string,
    public code: 'QUOTA' | 'NOT_FOUND' | 'NETWORK' | 'UNKNOWN'
  ) {
    super(message);
    this.name = 'YouTubeApiError';
  }
}

export function extractPlaylistId(url: string): string | null {
  const regex = /[?&]list=([^&#]*)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

export function validatePlaylistUrl(url: string): boolean {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})|(?:youtube\.com\/playlist\?list=)([^"&?\/\s]+)/;
  return regex.test(url) && url.includes('list=');
}

async function parseApiError(response: Response): Promise<YouTubeApiError> {
  try {
    const data = await response.json();
    const message: string = data?.error?.message ?? '';
    if (response.status === 403 && /quota/i.test(message)) {
      return new YouTubeApiError(
        'YouTube API quota exceeded. Resets at midnight Pacific Time.',
        'QUOTA'
      );
    }
    if (response.status === 404 || /not found/i.test(message)) {
      return new YouTubeApiError('Playlist not found or is private', 'NOT_FOUND');
    }
    return new YouTubeApiError(message || 'Failed to fetch from YouTube API', 'UNKNOWN');
  } catch {
    return new YouTubeApiError('Network error. Check your connection.', 'NETWORK');
  }
}

export function parseDuration(duration: string): number {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const seconds = parseInt(match[3] || '0', 10);
  return hours * 3600 + minutes * 60 + seconds;
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function formatLargeDuration(totalSeconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formatted: string;
} {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  let formatted = '';
  if (days > 0) formatted += `${days}d `;
  if (hours > 0) formatted += `${hours}h `;
  if (minutes > 0) formatted += `${minutes}m `;
  if (seconds > 0) formatted += `${seconds}s`;
  return { days, hours, minutes, seconds, formatted: formatted.trim() || '0s' };
}

export function calculateSpeedDuration(totalSeconds: number, speed: number): {
  duration: number;
  formatted: string;
} {
  const adjustedDuration = Math.floor(totalSeconds / speed);
  return {
    duration: adjustedDuration,
    formatted: formatLargeDuration(adjustedDuration).formatted,
  };
}

export async function fetchPlaylistInfo(
  playlistId: string,
  options?: FetchPlaylistOptions
): Promise<FetchPlaylistResult> {
  if (!options?.forceRefresh) {
    const cached = await getCachedPlaylist(playlistId);
    if (cached) {
      return { playlist: cached.playlist, fromCache: true, cachedAt: cached.cachedAt };
    }
  }

  const playlist = await fetchPlaylistFromApi(playlistId);
  await setCachedPlaylist(playlist);
  return { playlist, fromCache: false, cachedAt: Date.now() };
}

async function fetchPlaylistFromApi(playlistId: string): Promise<YouTubePlaylist> {
  const playlistResponse = await fetch(
    `${BASE_URL}/playlists?part=snippet,contentDetails&id=${playlistId}&key=${API_KEY}`
  );

  if (!playlistResponse.ok) throw await parseApiError(playlistResponse);

  const playlistData = await playlistResponse.json();
  if (!playlistData.items?.length) {
    throw new YouTubeApiError('Playlist not found or is private', 'NOT_FOUND');
  }

  const playlist = playlistData.items[0];
  const { videos, unavailableCount } = await fetchAllPlaylistVideos(playlistId);
  const itemCount: number = playlist.contentDetails.itemCount;
  const deletedVideoCount = Math.max(0, itemCount - videos.length, unavailableCount);

  return {
    id: playlist.id,
    title: playlist.snippet.title,
    description: playlist.snippet.description,
    channelTitle: playlist.snippet.channelTitle,
    thumbnail: playlist.snippet.thumbnails.high?.url || playlist.snippet.thumbnails.default.url,
    itemCount,
    videos,
    totalDuration: videos.reduce((sum, video) => sum + video.durationSeconds, 0),
    publishedAt: playlist.snippet.publishedAt,
    deletedVideoCount,
  };
}

async function fetchAllPlaylistVideos(playlistId: string): Promise<{
  videos: YouTubeVideo[];
  unavailableCount: number;
}> {
  let videos: YouTubeVideo[] = [];
  let unavailableCount = 0;
  let nextPageToken = '';

  do {
    const response = await fetch(
      `${BASE_URL}/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&pageToken=${nextPageToken}&key=${API_KEY}`
    );

    if (!response.ok) throw await parseApiError(response);

    const data = await response.json();
    const videoIds: string[] = [];
    for (const item of data.items ?? []) {
      if (item.snippet.resourceId.kind === 'youtube#video') {
        videoIds.push(item.snippet.resourceId.videoId);
      } else {
        unavailableCount++;
      }
    }

    if (videoIds.length > 0) {
      const { fetched, missing } = await fetchVideoDetails(videoIds);
      videos = [...videos, ...fetched];
      unavailableCount += missing;
    }

    nextPageToken = data.nextPageToken || '';
  } while (nextPageToken);

  return { videos, unavailableCount };
}

async function fetchVideoDetails(videoIds: string[]): Promise<{
  fetched: YouTubeVideo[];
  missing: number;
}> {
  const response = await fetch(
    `${BASE_URL}/videos?part=snippet,contentDetails,statistics&id=${videoIds.join(',')}&key=${API_KEY}`
  );

  if (!response.ok) throw await parseApiError(response);

  const data = await response.json();
  const byId = new Map<string, YouTubeVideo>();
  for (const video of data.items ?? []) {
    const item = video as {
      id: string;
      snippet: { title: string; thumbnails: { medium?: { url: string }; default: { url: string } }; channelTitle: string; publishedAt: string; description: string };
      contentDetails: { duration: string };
      statistics?: { viewCount?: string };
    };
    byId.set(item.id, {
      id: item.id,
      title: item.snippet.title,
      duration: item.contentDetails.duration,
      durationSeconds: parseDuration(item.contentDetails.duration),
      thumbnail: item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      viewCount: item.statistics?.viewCount,
      description: item.snippet.description,
    });
  }

  const fetched = videoIds
    .map((id) => byId.get(id))
    .filter((video): video is YouTubeVideo => video !== undefined);

  const uniqueRequested = new Set(videoIds).size;
  return { fetched, missing: uniqueRequested - byId.size };
}

export async function fetchMultiplePlaylists(
  urls: string[],
  onProgress?: (done: number, total: number) => void,
  options?: FetchPlaylistOptions
): Promise<FetchPlaylistResult[]> {
  const results: FetchPlaylistResult[] = [];
  for (let i = 0; i < urls.length; i++) {
    const id = extractPlaylistId(urls[i]);
    if (!id) throw new YouTubeApiError(`Invalid URL: ${urls[i]}`, 'UNKNOWN');
    results.push(await fetchPlaylistInfo(id, options));
    onProgress?.(i + 1, urls.length);
  }
  return results;
}

export function mergePlaylists(playlists: YouTubePlaylist[]) {
  const seen = new Map<string, YouTubeVideo>();
  for (const pl of playlists) {
    for (const v of pl.videos) {
      if (!seen.has(v.id)) seen.set(v.id, v);
    }
  }
  const uniqueVideos = Array.from(seen.values());
  const totalDuration = uniqueVideos.reduce((s, v) => s + v.durationSeconds, 0);
  const totalViews = uniqueVideos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0);
  return { playlists, uniqueVideos, totalDuration, totalViews };
}
