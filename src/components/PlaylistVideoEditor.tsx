import { useMemo, useState } from 'react';
import { Search, ExternalLink, Pencil } from 'lucide-react';
import { YouTubeVideo } from '../types/youtube';
import { formatDuration } from '../services/youtube';
import { VideoTag } from '../services/storage';
import { VideoCheckbox } from './ProgressBar';
import { useLanguage } from '../contexts/LanguageContext';

type EditorFilter = 'all' | 'watched' | 'unwatched' | 'important' | 'skip' | 'noted';

interface PlaylistVideoEditorProps {
  videos: YouTubeVideo[];
  watchedIds: Set<string>;
  tags: Record<string, VideoTag>;
  notes: Record<string, string>;
  onToggleWatched: (videoId: string) => void;
  onSetTag: (videoId: string, tag: VideoTag) => void;
  onSetNote: (videoId: string, text: string) => void;
  onMarkAll: () => void;
  onClearAll: () => void;
}

const EDITOR_FILTERS: { value: EditorFilter; labelKey: 'filterAll' | 'filterWatched' | 'unwatchedOnly' | 'tagImportant' | 'tagSkip' | 'filterNoted' }[] = [
  { value: 'all', labelKey: 'filterAll' },
  { value: 'watched', labelKey: 'filterWatched' },
  { value: 'unwatched', labelKey: 'unwatchedOnly' },
  { value: 'important', labelKey: 'tagImportant' },
  { value: 'skip', labelKey: 'tagSkip' },
  { value: 'noted', labelKey: 'filterNoted' },
];

export default function PlaylistVideoEditor({
  videos,
  watchedIds,
  tags,
  notes,
  onToggleWatched,
  onSetTag,
  onSetNote,
  onMarkAll,
  onClearAll,
}: PlaylistVideoEditorProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<EditorFilter>('all');

  const normalizedSearch = search.trim().toLowerCase();

  const visibleVideos = useMemo(() => videos.filter((video) => {
    const matchesSearch = !normalizedSearch ||
      video.title.toLowerCase().includes(normalizedSearch) ||
      (video.channelTitle?.toLowerCase().includes(normalizedSearch) ?? false) ||
      (notes[video.id]?.toLowerCase().includes(normalizedSearch) ?? false);

    const isWatched = watchedIds.has(video.id);
    const tag = tags[video.id] ?? null;
    const hasNote = Boolean(notes[video.id]?.trim());

    const matchesFilter =
      filter === 'all' ||
      (filter === 'watched' && isWatched) ||
      (filter === 'unwatched' && !isWatched) ||
      (filter === 'important' && tag === 'important') ||
      (filter === 'skip' && tag === 'skip') ||
      (filter === 'noted' && hasNote);

    return matchesSearch && matchesFilter;
  }), [videos, normalizedSearch, filter, watchedIds, tags, notes]);

  return (
    <section className="card overflow-hidden print:hidden">
      <div className="border-b border-zinc-100 p-4 dark:border-zinc-800 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Pencil className="h-4 w-4 text-yt-red" />
              <h3 className="text-base font-semibold text-zinc-900 dark:text-white">{t('manageVideos')}</h3>
            </div>
            <p className="mt-1 text-xs text-zinc-500">{t('manageVideosHint')}</p>
          </div>
          <div className="flex gap-2 text-xs">
            <button type="button" onClick={onMarkAll} className="font-medium text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
              {t('markAll')}
            </button>
            <span className="text-zinc-300 dark:text-zinc-600">|</span>
            <button type="button" onClick={onClearAll} className="font-medium text-zinc-500 hover:text-red-500">
              {t('reset')}
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchEditor')}
              className="input-field py-2.5 pl-10 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {EDITOR_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  filter === f.value
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                    : 'border border-zinc-200 text-zinc-600 dark:border-zinc-700'
                }`}
              >
                {t(f.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-h-[80vh] overflow-y-auto scrollbar-thin">
        {visibleVideos.length === 0 ? (
          <p className="p-8 text-center text-sm text-zinc-400">{t('noMatch')}</p>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {visibleVideos.map((video) => {
              const playlistIndex = videos.findIndex((v) => v.id === video.id);
              const isWatched = watchedIds.has(video.id);
              const tag = tags[video.id] ?? null;

              return (
                <div
                  key={video.id}
                  className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-start ${isWatched ? 'bg-zinc-50/80 dark:bg-zinc-900/40' : ''}`}
                >
                  <div className="flex min-w-0 flex-1 gap-3">
                    <VideoCheckbox checked={isWatched} onToggle={() => onToggleWatched(video.id)} />
                    <span className="mt-1 shrink-0 font-mono text-xs text-zinc-400">#{playlistIndex + 1}</span>
                    <img
                      src={video.thumbnail}
                      alt=""
                      className="h-14 w-24 shrink-0 rounded-lg object-cover"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-medium leading-snug ${isWatched ? 'line-through text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                          {video.title}
                        </p>
                        <span className="shrink-0 font-mono text-xs text-zinc-500">{formatDuration(video.durationSeconds)}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">{video.channelTitle}</p>
                      <a
                        href={`https://youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs text-yt-red hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {t('openYoutube')}
                      </a>
                    </div>
                  </div>

                  <div className="flex w-full flex-col gap-2 sm:w-64 sm:shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                      {(['important', 'skip', null] as const).map((value) => {
                        const active = tag === value;
                        const label = value === 'important' ? t('tagImportant') : value === 'skip' ? t('tagSkip') : t('tagNone');
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => onSetTag(video.id, value)}
                            className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                              active
                                ? value === 'important'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                  : value === 'skip'
                                    ? 'bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200'
                                    : 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                                : 'border border-zinc-200 text-zinc-500 dark:border-zinc-700'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={notes[video.id] ?? ''}
                      onChange={(e) => onSetNote(video.id, e.target.value)}
                      placeholder={t('notePlaceholder')}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-800 placeholder-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="border-t border-zinc-100 px-4 py-3 text-xs text-zinc-400 dark:border-zinc-800 sm:px-5">
        {t('showingCount')} {visibleVideos.length} / {videos.length} {t('videos').toLowerCase()}
      </div>
    </section>
  );
}
