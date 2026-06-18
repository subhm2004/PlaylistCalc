import { useState, useRef, useMemo } from 'react';
import {
  Clock, Video, Eye, Calendar, Search,
  ArrowLeft, ExternalLink, BarChart3,
  Copy, Printer, QrCode, Star, RefreshCw, Database,
} from 'lucide-react';
import { YouTubePlaylist, PlaylistStats } from '../types/youtube';
import { formatDuration, formatLargeDuration } from '../services/youtube';
import SpeedCalculator from './SpeedCalculator';
import WatchPlanner from './WatchPlanner';
import DurationBreakdown from './DurationBreakdown';
import PlaylistAnalytics from './PlaylistAnalytics';
import ProgressBar, { VideoCheckbox } from './ProgressBar';
import VirtualVideoList, { VideoTagBadge } from './VirtualVideoList';
import QRCodeModal from './QRCodeModal';
import PlaylistVideoEditor from './PlaylistVideoEditor';
import { usePlaylistProgress } from '../hooks/usePlaylistProgress';
import { useVideoTags } from '../hooks/useVideoTags';
import { useVideoNotes } from '../hooks/useVideoNotes';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { buildSummaryText, DurationFilter, matchesDurationFilter } from '../utils/playlistStats';
import { isFavorite, toggleFavorite, entryFromPlaylist } from '../services/storage';
import { formatCacheAge } from '../services/playlistCache';

interface PlaylistResultsProps {
  playlist: YouTubePlaylist;
  playlistUrl: string;
  fromCache?: boolean;
  cachedAt?: number;
  onRefresh?: () => void;
  onReset: () => void;
}

const DURATION_FILTER_KEYS: { value: DurationFilter; labelKey: string }[] = [
  { value: 'all', labelKey: 'filterAll' },
  { value: 'short', labelKey: '< 5 min' },
  { value: 'medium', labelKey: '5–20 min' },
  { value: 'long', labelKey: '20+ min' },
];

export default function PlaylistResults({
  playlist, playlistUrl, fromCache, cachedAt, onRefresh, onReset,
}: PlaylistResultsProps) {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const searchRef = useRef<HTMLInputElement>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'duration' | 'title' | 'published'>('duration');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [unwatchedOnly, setUnwatchedOnly] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [favorited, setFavorited] = useState(() => isFavorite(playlist.id));

  const progress = usePlaylistProgress(playlist.id, playlist.videos);
  const { tags, cycleTag, setTag } = useVideoTags(playlist.id);
  const { notes, setNote } = useVideoNotes(playlist.id);

  useKeyboardShortcuts({
    onSearch: () => searchRef.current?.focus(),
    onEscape: onReset,
  });

  const stats: PlaylistStats = {
    totalVideos: playlist.videos.length,
    totalDuration: playlist.totalDuration,
    totalViews: playlist.videos.reduce((sum, video) => sum + (parseInt(video.viewCount || '0')), 0),
    averageDuration: Math.floor(playlist.totalDuration / playlist.videos.length),
    longestVideo: playlist.videos.reduce((longest, video) =>
      (!longest || video.durationSeconds > longest.durationSeconds) ? video : longest, null),
    shortestVideo: playlist.videos.reduce((shortest, video) =>
      (!shortest || video.durationSeconds < shortest.durationSeconds) ? video : shortest, null),
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredAndSortedVideos = useMemo(() => playlist.videos
    .filter((video) => {
      const matchesSearch = !normalizedSearch ||
        video.title.toLowerCase().includes(normalizedSearch) ||
        (video.channelTitle?.toLowerCase().includes(normalizedSearch) ?? false);
      const matchesDuration = matchesDurationFilter(video.durationSeconds, durationFilter);
      const matchesWatched = !unwatchedOnly || !progress.watchedIds.has(video.id);
      return matchesSearch && matchesDuration && matchesWatched;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'duration': comparison = a.durationSeconds - b.durationSeconds; break;
        case 'title': comparison = a.title.localeCompare(b.title); break;
        case 'published': comparison = new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime(); break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    }), [playlist.videos, normalizedSearch, durationFilter, unwatchedOnly, progress.watchedIds, sortBy, sortOrder]);

  const copySummary = async () => {
    const text = buildSummaryText(playlist, progress.watchedCount, progress.remainingDuration);
    await navigator.clipboard.writeText(text);
    toast.success(t('copied'));
  };

  const handleFavorite = () => {
    const added = toggleFavorite(entryFromPlaylist(playlist, playlistUrl));
    setFavorited(added);
    toast.success(added ? t('favoriteAdded') : t('favoriteRemoved'));
  };

  const handlePDF = async () => {
    const { exportToPDF } = await import('../services/pdfExport');
    exportToPDF(playlist, { watched: progress.watchedCount, total: playlist.videos.length });
    toast.success(t('exportSuccess'));
  };

  const duration = formatLargeDuration(playlist.totalDuration);
  const remaining = formatLargeDuration(progress.remainingDuration);
  const playlistLink = `https://youtube.com/playlist?list=${playlist.id}`;

  const statCards = [
    { label: t('totalDuration'), value: duration.formatted, icon: Clock, color: 'text-yt-red' },
    { label: t('remaining'), value: remaining.formatted, icon: BarChart3, color: 'text-amber-500' },
    { label: t('totalViews'), value: stats.totalViews.toLocaleString(), icon: Eye, color: 'text-blue-500' },
    { label: t('videos'), value: String(stats.totalVideos), icon: Video, color: 'text-emerald-500' },
  ];

  const renderVideoRow = (video: typeof playlist.videos[0], index: number) => {
    const isWatched = progress.watchedIds.has(video.id);
    const tag = tags[video.id] ?? null;
    return (
      <div className={`group flex h-full gap-3 px-4 py-3 ${isWatched ? 'opacity-60' : ''}`}>
        <VideoCheckbox checked={isWatched} onToggle={() => progress.toggle(video.id)} />
        <VideoTagBadge tag={tag} onClick={() => cycleTag(video.id)} />
        <a
          href={`https://youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 flex-1 gap-4"
        >
          <div className="relative shrink-0">
            <img src={video.thumbnail} alt="" className="h-[76px] w-[134px] rounded-lg object-cover" loading="lazy" />
            <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 font-mono text-[10px] text-white">
              {formatDuration(video.durationSeconds)}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className={`line-clamp-2 text-sm font-medium leading-snug group-hover:text-yt-red ${isWatched ? 'line-through text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                {video.title}
              </h4>
              <span className="shrink-0 font-mono text-xs text-zinc-400">#{index + 1}</span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500">{video.channelTitle}</p>
            <div className="mt-1.5 flex gap-3 text-xs text-zinc-400">
              {video.viewCount && <span><Eye className="mr-0.5 inline h-3 w-3" />{parseInt(video.viewCount).toLocaleString()}</span>}
              <span><Calendar className="mr-0.5 inline h-3 w-3" />{new Date(video.publishedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </a>
      </div>
    );
  };

  return (
    <div id="print-area" className="animate-fade-in mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <button onClick={onReset} className="btn-secondary text-sm">
          <ArrowLeft className="h-4 w-4" /> {t('newPlaylist')}
        </button>
        <span className="ml-auto text-xs text-zinc-400">{t('keyboardHint')}</span>
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          <div className="relative h-48 w-full shrink-0 sm:h-auto sm:w-56">
            <img src={playlist.thumbnail} alt={playlist.title} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col justify-center p-6">
            <h2 className="text-xl font-bold leading-snug text-zinc-900 dark:text-white sm:text-2xl">{playlist.title}</h2>
            <p className="mt-1.5 text-sm text-zinc-500">{playlist.channelTitle}</p>
            {fromCache && cachedAt && (
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 print:hidden">
                <Database className="h-3 w-3" />
                {t('cachedData')} · {formatCacheAge(cachedAt, lang)}
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 font-mono text-sm font-semibold dark:bg-zinc-800">
                <Clock className="h-3.5 w-3.5 text-yt-red" /> {duration.formatted}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-sm dark:bg-zinc-800">
                <Video className="h-3.5 w-3.5" /> {stats.totalVideos}
              </span>
              <a href={playlistLink} target="_blank" rel="noopener noreferrer" className="text-sm text-yt-red hover:underline print:hidden">
                <ExternalLink className="mr-1 inline h-3 w-3" />{t('openYoutube')}
              </a>
              <button onClick={handleFavorite} className="btn-secondary py-1.5 text-xs print:hidden">
                <Star className={`h-3.5 w-3.5 ${favorited ? 'fill-amber-400 text-amber-400' : ''}`} />
              </button>
              <button onClick={copySummary} className="btn-secondary py-1.5 text-xs print:hidden">
                <Copy className="h-3.5 w-3.5" /> {t('copySummary')}
              </button>
              <button onClick={() => window.print()} className="btn-secondary py-1.5 text-xs print:hidden">
                <Printer className="h-3.5 w-3.5" /> {t('print')}
              </button>
              <button onClick={() => setShowQR(true)} className="btn-secondary py-1.5 text-xs print:hidden">
                <QrCode className="h-3.5 w-3.5" /> {t('qrCode')}
              </button>
              {onRefresh && (
                <button onClick={onRefresh} className="btn-secondary py-1.5 text-xs print:hidden" title={t('refreshData')}>
                  <RefreshCw className="h-3.5 w-3.5" /> {t('refreshData')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="print:hidden">
        <ProgressBar
          watchedCount={progress.watchedCount}
          totalCount={playlist.videos.length}
          progressPercent={progress.progressPercent}
          onMarkAll={progress.markAll}
          onClearAll={progress.clearAll}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-4">
            <div className="flex items-center justify-between">
              <p className="stat-label">{label}</p>
              <Icon className={`h-4 w-4 ${color}`} />
            </div>
            <p className="stat-value mt-2 text-lg sm:text-xl">{value}</p>
          </div>
        ))}
      </div>

      <PlaylistAnalytics playlist={playlist} />

      <div className="grid gap-6 lg:grid-cols-2 print:hidden">
        <WatchPlanner remainingSeconds={progress.remainingDuration} hasProgress={progress.watchedCount > 0} />
        <DurationBreakdown videos={playlist.videos} />
      </div>

      <div className="print:hidden">
        <SpeedCalculator totalDuration={progress.remainingDuration || playlist.totalDuration} />
      </div>

      <div className="card space-y-3 p-4 print:hidden">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              ref={searchRef}
              type="text"
              placeholder={t('search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field py-2.5 pl-10 text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option value="duration">Duration</option>
              <option value="title">Title</option>
              <option value="published">Date</option>
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as typeof sortOrder)}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
            <button onClick={handlePDF} className="btn-secondary">
              <Printer className="h-4 w-4" />
              {t('pdf')}
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {DURATION_FILTER_KEYS.map((f) => (
            <button key={f.value} type="button" onClick={() => setDurationFilter(f.value)}
              className={`rounded-lg px-3 py-1 text-xs font-medium ${durationFilter === f.value ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'border border-zinc-200 text-zinc-600 dark:border-zinc-700'}`}>
              {f.value === 'all' ? t('filterAll') : f.labelKey}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setUnwatchedOnly((v) => !v)}
            className={`rounded-lg px-3 py-1 text-xs font-medium ${unwatchedOnly ? 'bg-emerald-600 text-white' : 'border border-zinc-200 text-zinc-600 dark:border-zinc-700'}`}
          >
            {t('unwatchedOnly')}
          </button>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {t('videos')} <span className="font-normal text-zinc-400">({filteredAndSortedVideos.length})</span>
        </h3>
        {filteredAndSortedVideos.length === 0 ? (
          <div className="card p-12 text-center text-sm text-zinc-400">{t('noMatch')}</div>
        ) : filteredAndSortedVideos.length > 30 ? (
          <VirtualVideoList videos={filteredAndSortedVideos} renderRow={renderVideoRow} />
        ) : (
          <div className="card divide-y divide-zinc-100 overflow-hidden dark:divide-zinc-800">
            {filteredAndSortedVideos.map((v, i) => (
              <div key={v.id} style={{ minHeight: 108 }}>{renderVideoRow(v, i)}</div>
            ))}
          </div>
        )}
      </div>

      <PlaylistVideoEditor
        videos={playlist.videos}
        watchedIds={progress.watchedIds}
        tags={tags}
        notes={notes}
        onToggleWatched={progress.toggle}
        onSetTag={setTag}
        onSetNote={setNote}
        onMarkAll={progress.markAll}
        onClearAll={progress.clearAll}
      />

      {showQR && <QRCodeModal url={playlistLink} title={playlist.title} onClose={() => setShowQR(false)} />}
    </div>
  );
}
