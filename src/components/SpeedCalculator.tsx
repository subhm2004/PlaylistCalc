import { useState } from 'react';
import { Gauge } from 'lucide-react';
import { calculateSpeedDuration, formatLargeDuration } from '../services/youtube';

interface SpeedCalculatorProps {
  totalDuration: number;
}

const PRESET_SPEEDS = [1, 1.25, 1.5, 1.75, 2];

export default function SpeedCalculator({ totalDuration }: SpeedCalculatorProps) {
  const [customSpeed, setCustomSpeed] = useState(1.25);
  const [selectedSpeed, setSelectedSpeed] = useState(1.25);

  const activeSpeed = selectedSpeed === -1 ? customSpeed : selectedSpeed;
  const activeCalc = calculateSpeedDuration(totalDuration, activeSpeed);
  const timeSaved = totalDuration - activeCalc.duration;

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-950/50">
          <Gauge className="h-4 w-4 text-violet-600 dark:text-violet-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Playback speed</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">How long at different speeds</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESET_SPEEDS.map((speed) => (
          <button
            key={speed}
            onClick={() => setSelectedSpeed(speed)}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
              selectedSpeed === speed
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600'
            }`}
          >
            {speed === 1 ? '1x' : `${speed}x`}
          </button>
        ))}
        <button
          onClick={() => setSelectedSpeed(-1)}
          className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
            selectedSpeed === -1
              ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
              : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600'
          }`}
        >
          Custom
        </button>
      </div>

      {selectedSpeed === -1 && (
        <div className="mt-4 flex items-center gap-3">
          <input
            type="range"
            min="0.25"
            max="3"
            step="0.05"
            value={customSpeed}
            onChange={(e) => setCustomSpeed(parseFloat(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-zinc-200 accent-yt-red dark:bg-zinc-700"
          />
          <span className="w-12 text-right font-mono text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {customSpeed}x
          </span>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-800/50">
          <p className="stat-label">Watch time</p>
          <p className="stat-value mt-1 text-lg">{activeCalc.formatted}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/30">
          <p className="stat-label text-emerald-600 dark:text-emerald-400">Time saved</p>
          <p className="mt-1 font-mono text-lg font-semibold text-emerald-700 dark:text-emerald-300">
            {formatLargeDuration(timeSaved).formatted}
          </p>
        </div>
      </div>
    </div>
  );
}
