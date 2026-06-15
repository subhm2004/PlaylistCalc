import { YouTubeVideo } from '../types/youtube';
import { formatLargeDuration } from '../services/youtube';
import { YouTubePlaylist } from '../types/youtube';

export type DurationFilter = 'all' | 'short' | 'medium' | 'long';

export interface DurationBucket {
  label: string;
  min: number;
  max: number;
  count: number;
  color: string;
}

const BUCKET_DEFS = [
  { label: '< 5 min', min: 0, max: 300, color: 'bg-emerald-500' },
  { label: '5–15 min', min: 300, max: 900, color: 'bg-blue-500' },
  { label: '15–30 min', min: 900, max: 1800, color: 'bg-violet-500' },
  { label: '30–60 min', min: 1800, max: 3600, color: 'bg-orange-500' },
  { label: '60+ min', min: 3600, max: Infinity, color: 'bg-yt-red' },
];

export function getDurationBuckets(videos: YouTubeVideo[]): DurationBucket[] {
  return BUCKET_DEFS.map(({ label, min, max, color }) => ({
    label,
    min,
    max,
    color,
    count: videos.filter((v) => v.durationSeconds >= min && v.durationSeconds < max).length,
  }));
}

export function matchesDurationFilter(seconds: number, filter: DurationFilter): boolean {
  switch (filter) {
    case 'short':
      return seconds < 300;
    case 'medium':
      return seconds >= 300 && seconds < 1200;
    case 'long':
      return seconds >= 1200;
    default:
      return true;
  }
}

export function buildSummaryText(
  playlist: YouTubePlaylist,
  watchedCount?: number,
  remainingDuration?: number
): string {
  const total = formatLargeDuration(playlist.totalDuration).formatted;
  const lines = [
    `📺 ${playlist.title}`,
    `Channel: ${playlist.channelTitle}`,
    `Videos: ${playlist.videos.length}`,
    `Total duration: ${total}`,
    `Link: https://youtube.com/playlist?list=${playlist.id}`,
  ];

  if (watchedCount !== undefined && watchedCount > 0) {
    const pct = Math.round((watchedCount / playlist.videos.length) * 100);
    lines.push(`Progress: ${watchedCount}/${playlist.videos.length} (${pct}%)`);
    if (remainingDuration !== undefined) {
      lines.push(`Remaining: ${formatLargeDuration(remainingDuration).formatted}`);
    }
  }

  lines.push('', '— PlaylistCalc');
  return lines.join('\n');
}

export function calcFinishDate(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + Math.ceil(days));
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatHoursMinutes(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}
