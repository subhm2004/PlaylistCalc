import { Clock, History, Trash2 } from 'lucide-react';
import { PlaylistHistoryEntry } from '../services/storage';
import { formatLargeDuration } from '../services/youtube';
import { useLanguage } from '../contexts/LanguageContext';

interface RecentHistoryProps {
  history: PlaylistHistoryEntry[];
  onSelect: (url: string) => void;
  onClear: () => void;
}

export default function RecentHistory({ history, onSelect, onClear }: RecentHistoryProps) {
  const { t } = useLanguage();
  if (history.length === 0) return null;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-8 sm:px-6">
      <div className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            <History className="h-4 w-4 text-zinc-400" />
            {t('recent')}
          </div>
          <button onClick={onClear} className="text-xs text-zinc-400 hover:text-red-500">
            {t('clear')}
          </button>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {history.map((entry) => (
            <button
              key={entry.id}
              onClick={() => onSelect(entry.url)}
              className="flex w-full items-center gap-3 py-3 text-left first:pt-0 last:pb-0 hover:opacity-80"
            >
              <img
                src={entry.thumbnail}
                alt=""
                className="h-11 w-20 shrink-0 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-900 dark:text-white">{entry.title}</p>
                <p className="truncate text-xs text-zinc-500">{entry.channelTitle}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-300">
                  {formatLargeDuration(entry.totalDuration).formatted}
                </p>
                <p className="text-[11px] text-zinc-400">{entry.videoCount} videos</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
