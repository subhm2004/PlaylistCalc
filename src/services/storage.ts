import { YouTubePlaylist } from '../types/youtube';

const HISTORY_KEY = 'playlistcalc_history';
const FAVORITES_KEY = 'playlistcalc_favorites';
const PROGRESS_PREFIX = 'playlistcalc_progress_';
const TAGS_PREFIX = 'playlistcalc_tags_';
const NOTES_PREFIX = 'playlistcalc_notes_';
const MAX_HISTORY = 8;

export type VideoTag = 'important' | 'skip' | null;

export interface PlaylistHistoryEntry {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  videoCount: number;
  totalDuration: number;
  url: string;
  analyzedAt: string;
}

export function saveToHistory(playlist: YouTubePlaylist, url: string) {
  const entry: PlaylistHistoryEntry = {
    id: playlist.id,
    title: playlist.title,
    thumbnail: playlist.thumbnail,
    channelTitle: playlist.channelTitle,
    videoCount: playlist.videos.length,
    totalDuration: playlist.totalDuration,
    url,
    analyzedAt: new Date().toISOString(),
  };

  const history = getHistory().filter((h) => h.id !== playlist.id);
  history.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
}

export function getHistory(): PlaylistHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}

export function getFavorites(): PlaylistHistoryEntry[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isFavorite(playlistId: string): boolean {
  return getFavorites().some((f) => f.id === playlistId);
}

export function toggleFavorite(entry: PlaylistHistoryEntry): boolean {
  const favorites = getFavorites();
  const exists = favorites.some((f) => f.id === entry.id);
  if (exists) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.filter((f) => f.id !== entry.id)));
    return false;
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([entry, ...favorites].slice(0, 20)));
  return true;
}

export function removeFavorite(playlistId: string) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(getFavorites().filter((f) => f.id !== playlistId)));
}

export function clearFavorites() {
  localStorage.removeItem(FAVORITES_KEY);
}

export function getWatchedIds(playlistId: string): string[] {
  try {
    const raw = localStorage.getItem(`${PROGRESS_PREFIX}${playlistId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveWatchedIds(playlistId: string, ids: string[]) {
  localStorage.setItem(`${PROGRESS_PREFIX}${playlistId}`, JSON.stringify(ids));
}

export function clearProgress(playlistId: string) {
  localStorage.removeItem(`${PROGRESS_PREFIX}${playlistId}`);
}

export function getVideoTags(playlistId: string): Record<string, VideoTag> {
  try {
    const raw = localStorage.getItem(`${TAGS_PREFIX}${playlistId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveVideoTags(playlistId: string, tags: Record<string, VideoTag>) {
  localStorage.setItem(`${TAGS_PREFIX}${playlistId}`, JSON.stringify(tags));
}

export function getVideoNotes(playlistId: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(`${NOTES_PREFIX}${playlistId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveVideoNotes(playlistId: string, notes: Record<string, string>) {
  localStorage.setItem(`${NOTES_PREFIX}${playlistId}`, JSON.stringify(notes));
}

export function entryFromPlaylist(playlist: YouTubePlaylist, url: string): PlaylistHistoryEntry {
  return {
    id: playlist.id,
    title: playlist.title,
    thumbnail: playlist.thumbnail,
    channelTitle: playlist.channelTitle,
    videoCount: playlist.videos.length,
    totalDuration: playlist.totalDuration,
    url,
    analyzedAt: new Date().toISOString(),
  };
}
