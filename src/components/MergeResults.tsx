import { ArrowLeft, Clock, Eye, Video } from 'lucide-react';
import { MergedPlaylistResult } from '../types/youtube';
import { formatLargeDuration } from '../services/youtube';
import { useLanguage } from '../contexts/LanguageContext';

interface MergeResultsProps {
  result: MergedPlaylistResult;
  onReset: () => void;
}

export default function MergeResults({ result, onReset }: MergeResultsProps) {
  const { t } = useLanguage();
  const duration = formatLargeDuration(result.totalDuration);

  return (
    <div className="animate-fade-in mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <button onClick={onReset} className="btn-secondary text-sm print:hidden">
        <ArrowLeft className="h-4 w-4" />
        {t('newPlaylist')}
      </button>

      <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{t('mergeSummary')}</h2>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="card p-4">
          <p className="stat-label">{t('mergedTotal')}</p>
          <p className="stat-value mt-2 text-lg">{duration.formatted}</p>
        </div>
        <div className="card p-4">
          <p className="stat-label">{t('uniqueVideos')}</p>
          <p className="stat-value mt-2 text-lg">{result.uniqueVideos.length}</p>
        </div>
        <div className="card p-4">
          <p className="stat-label">{t('totalViews')}</p>
          <p className="stat-value mt-2 text-lg">{result.totalViews.toLocaleString()}</p>
        </div>
        <div className="card p-4">
          <p className="stat-label">{t('playlists')}</p>
          <p className="stat-value mt-2 text-lg">{result.playlists.length}</p>
        </div>
      </div>

      <div className="space-y-3">
        {result.playlists.map((pl) => (
          <div key={pl.id} className="card flex items-center gap-4 p-4">
            <img src={pl.thumbnail} alt={pl.title} className="h-14 w-24 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-zinc-900 dark:text-white">{pl.title}</p>
              <p className="text-xs text-zinc-500">{pl.channelTitle}</p>
            </div>
            <div className="shrink-0 text-right text-sm">
              <p className="flex items-center gap-1 font-mono font-semibold">
                <Clock className="h-3.5 w-3.5" />
                {formatLargeDuration(pl.totalDuration).formatted}
              </p>
              <p className="flex items-center justify-end gap-1 text-xs text-zinc-400">
                <Video className="h-3 w-3" /> {pl.videos.length}
                <Eye className="ml-2 h-3 w-3" />
                {pl.videos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
