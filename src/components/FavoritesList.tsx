import { Clock, Star, Trash2 } from 'lucide-react';
import { PlaylistHistoryEntry } from '../services/storage';
import { formatLargeDuration } from '../services/youtube';
import { useLanguage } from '../contexts/LanguageContext';

interface FavoritesListProps {
  favorites: PlaylistHistoryEntry[];
  onSelect: (url: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function FavoritesList({ favorites, onSelect, onRemove, onClear }: FavoritesListProps) {
  const { t } = useLanguage();
  if (favorites.length === 0) return null;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-4 sm:px-6">
      <div className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {t('favorites')}
          </div>
          <button onClick={onClear} className="text-xs text-zinc-400 hover:text-red-500">{t('clear')}</button>
        </div>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {favorites.map((entry) => (
            <div key={entry.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <button onClick={() => onSelect(entry.url)} className="flex min-w-0 flex-1 items-center gap-3 text-left hover:opacity-80">
                <img src={entry.thumbnail} alt="" className="h-11 w-20 shrink-0 rounded-md object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{entry.title}</p>
                  <p className="truncate text-xs text-zinc-500">{entry.channelTitle}</p>
                </div>
              </button>
              <p className="shrink-0 font-mono text-xs text-zinc-500">
                {formatLargeDuration(entry.totalDuration).formatted}
              </p>
              <button onClick={() => onRemove(entry.id)} className="shrink-0 text-amber-400 hover:text-red-500">
                <Star className="h-4 w-4 fill-current" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
