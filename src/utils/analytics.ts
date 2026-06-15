import { YouTubeVideo } from '../types/youtube';
import { formatLargeDuration } from '../services/youtube';

export interface ChannelStat {
  name: string;
  count: number;
  duration: number;
  views: number;
}

export interface MonthStat {
  month: string;
  count: number;
}

export function getChannelBreakdown(videos: YouTubeVideo[]): ChannelStat[] {
  const map = new Map<string, ChannelStat>();
  for (const v of videos) {
    const existing = map.get(v.channelTitle) ?? { name: v.channelTitle, count: 0, duration: 0, views: 0 };
    existing.count++;
    existing.duration += v.durationSeconds;
    existing.views += parseInt(v.viewCount || '0');
    map.set(v.channelTitle, existing);
  }
  return Array.from(map.values()).sort((a, b) => b.duration - a.duration);
}

export function getUploadTimeline(videos: YouTubeVideo[]): MonthStat[] {
  const map = new Map<string, number>();
  for (const v of videos) {
    const d = new Date(v.publishedAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }));
}

export function getBingeScore(totalSeconds: number): {
  label: string;
  emoji: string;
  description: string;
} {
  const hours = totalSeconds / 3600;
  if (hours <= 8) return { label: 'One sitting', emoji: '⚡', description: 'Finish in a single binge session' };
  if (hours <= 24) return { label: 'Weekend binge', emoji: '🍿', description: 'Perfect for a lazy weekend' };
  if (hours <= 72) return { label: '3-day marathon', emoji: '📺', description: 'A few dedicated days needed' };
  if (hours <= 168) return { label: '1 week project', emoji: '📅', description: 'Plan a week of daily watching' };
  return { label: 'Long haul', emoji: '🏔️', description: 'This is a serious commitment' };
}

export function getStudyWeeks(totalVideos: number, lecturesPerDay: number): number {
  if (lecturesPerDay <= 0) return 0;
  return Math.ceil(totalVideos / lecturesPerDay / 7);
}

export function getLongestVideo(videos: YouTubeVideo[]): YouTubeVideo | null {
  return videos.reduce<YouTubeVideo | null>(
    (best, v) => (!best || v.durationSeconds > best.durationSeconds ? v : best),
    null
  );
}

export function formatMonthLabel(month: string): string {
  const [year, m] = month.split('-');
  const date = new Date(parseInt(year), parseInt(m) - 1);
  return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

export function comparePlaylists(a: { totalDuration: number; videos: YouTubeVideo[] }, b: typeof a) {
  const viewsA = a.videos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0);
  const viewsB = b.videos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0);
  const shorter = a.totalDuration <= b.totalDuration ? 'a' : 'b';
  const diff = Math.abs(a.totalDuration - b.totalDuration);
  return { viewsA, viewsB, shorter, diffFormatted: formatLargeDuration(diff).formatted };
}
