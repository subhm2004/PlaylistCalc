import { CheckCircle2, Circle } from 'lucide-react';

interface ProgressBarProps {
  watchedCount: number;
  totalCount: number;
  progressPercent: number;
  onMarkAll: () => void;
  onClearAll: () => void;
}

export default function ProgressBar({
  watchedCount,
  totalCount,
  progressPercent,
  onMarkAll,
  onClearAll,
}: ProgressBarProps) {
  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Your progress</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onMarkAll}
            className="text-xs font-medium text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            Mark all
          </button>
          <span className="text-zinc-300 dark:text-zinc-600">|</span>
          <button
            onClick={onClearAll}
            className="text-xs font-medium text-zinc-500 hover:text-red-500"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mb-2 flex items-end justify-between">
        <span className="font-mono text-2xl font-bold text-zinc-900 dark:text-white">
          {progressPercent}%
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {watchedCount} / {totalCount} videos
        </span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-zinc-400">
        Tick videos below as you watch — progress saves automatically
      </p>
    </div>
  );
}

export function VideoCheckbox({
  checked,
  onToggle,
}: {
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      className="mt-1 shrink-0 text-zinc-300 transition-colors hover:text-emerald-500 dark:text-zinc-600"
      aria-label={checked ? 'Mark as unwatched' : 'Mark as watched'}
    >
      {checked ? (
        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
      ) : (
        <Circle className="h-5 w-5" />
      )}
    </button>
  );
}
