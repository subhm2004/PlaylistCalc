import { useState } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { formatLargeDuration } from '../services/youtube';
import { calcFinishDate, formatHoursMinutes } from '../utils/playlistStats';

interface WatchPlannerProps {
  remainingSeconds: number;
  hasProgress: boolean;
}

const PRESETS = [0.5, 1, 1.5, 2, 3];

export default function WatchPlanner({ remainingSeconds, hasProgress }: WatchPlannerProps) {
  const [hoursPerDay, setHoursPerDay] = useState(1);

  const secondsPerDay = hoursPerDay * 3600;
  const daysNeeded = remainingSeconds > 0 ? remainingSeconds / secondsPerDay : 0;
  const finishDate = calcFinishDate(daysNeeded);

  if (remainingSeconds <= 0) {
    return (
      <div className="card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/50">
            <CalendarDays className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Watch planner</h3>
            <p className="text-sm text-emerald-600 dark:text-emerald-400">Playlist complete! 🎉</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/50">
          <CalendarDays className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Watch planner</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {hasProgress ? 'Remaining time' : 'Total time'}: {formatLargeDuration(remainingSeconds).formatted}
          </p>
        </div>
      </div>

      <p className="mb-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
        How many hours per day will you watch?
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((h) => (
          <button
            key={h}
            onClick={() => setHoursPerDay(h)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
              hoursPerDay === h
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            {h}h/day
          </button>
        ))}
      </div>

      <input
        type="range"
        min="0.25"
        max="8"
        step="0.25"
        value={hoursPerDay}
        onChange={(e) => setHoursPerDay(parseFloat(e.target.value))}
        className="mb-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-yt-red dark:bg-zinc-700"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/50">
          <p className="stat-label">Days needed</p>
          <p className="stat-value mt-1 text-lg">
            {daysNeeded < 1 ? '< 1' : Math.ceil(daysNeeded)}
          </p>
        </div>
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/50">
          <p className="stat-label">Finish by</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{finishDate}</p>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
        <Clock className="h-3 w-3" />
        At {formatHoursMinutes(hoursPerDay * 3600)}/day → done in{' '}
        {daysNeeded < 1
          ? 'less than a day'
          : `${Math.ceil(daysNeeded)} day${Math.ceil(daysNeeded) > 1 ? 's' : ''}`}
      </p>
    </div>
  );
}
