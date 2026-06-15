import { ArrowLeft, Clock, Eye, Video, Trophy } from 'lucide-react';
import { YouTubePlaylist } from '../types/youtube';
import { formatLargeDuration } from '../services/youtube';
import { comparePlaylists } from '../utils/analytics';
import { useLanguage } from '../contexts/LanguageContext';

interface CompareResultsProps {
  playlists: [YouTubePlaylist, YouTubePlaylist];
  onReset: () => void;
}

function PlaylistCard({ playlist, highlight }: { playlist: YouTubePlaylist; highlight?: boolean }) {
  const duration = formatLargeDuration(playlist.totalDuration);
  const views = playlist.videos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0);

  return (
    <div className={`card overflow-hidden ${highlight ? 'ring-2 ring-emerald-500' : ''}`}>
      <img src={playlist.thumbnail} alt={playlist.title} className="h-36 w-full object-cover" />
      <div className="p-5">
        {highlight && (
          <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <Trophy className="h-3 w-3" /> Shorter
          </span>
        )}
        <h3 className="line-clamp-2 font-bold text-zinc-900 dark:text-white">{playlist.title}</h3>
        <p className="mt-1 text-sm text-zinc-500">{playlist.channelTitle}</p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-zinc-500"><Clock className="h-3.5 w-3.5" /> Duration</span>
            <span className="font-mono font-semibold">{duration.formatted}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-zinc-500"><Video className="h-3.5 w-3.5" /> Videos</span>
            <span className="font-mono font-semibold">{playlist.videos.length}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-zinc-500"><Eye className="h-3.5 w-3.5" /> Views</span>
            <span className="font-mono font-semibold">{views.toLocaleString()}</span>
          </div>
          {playlist.deletedVideoCount > 0 && (
            <p className="text-xs text-amber-600">{playlist.deletedVideoCount} unavailable</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CompareResults({ playlists, onReset }: CompareResultsProps) {
  const { t } = useLanguage();
  const [a, b] = playlists;
  const cmp = comparePlaylists(a, b);

  return (
    <div className="animate-fade-in mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <button onClick={onReset} className="btn-secondary text-sm print:hidden">
        <ArrowLeft className="h-4 w-4" />
        {t('newPlaylist')}
      </button>

      <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{t('compareSideBySide')}</h2>

      <div className="card bg-zinc-50 p-4 text-center dark:bg-zinc-800/50">
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Difference: <span className="font-mono font-bold text-yt-red">{cmp.diffFormatted}</span>
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PlaylistCard playlist={a} highlight={cmp.shorter === 'a'} />
        <PlaylistCard playlist={b} highlight={cmp.shorter === 'b'} />
      </div>
    </div>
  );
}
