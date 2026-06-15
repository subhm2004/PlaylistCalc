import { BarChart2 } from 'lucide-react';
import { YouTubeVideo } from '../types/youtube';
import { getDurationBuckets } from '../utils/playlistStats';

interface DurationBreakdownProps {
  videos: YouTubeVideo[];
}

export default function DurationBreakdown({ videos }: DurationBreakdownProps) {
  const buckets = getDurationBuckets(videos);
  const maxCount = Math.max(...buckets.map((b) => b.count), 1);

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950/50">
          <BarChart2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Duration breakdown</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">How videos are distributed by length</p>
        </div>
      </div>

      <div className="space-y-3">
        {buckets.map((bucket) => (
          <div key={bucket.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-600 dark:text-zinc-300">{bucket.label}</span>
              <span className="text-zinc-400">
                {bucket.count} video{bucket.count !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${bucket.color}`}
                style={{ width: `${(bucket.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
