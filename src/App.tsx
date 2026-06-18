import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/Header';
import LandingHero from './components/LandingHero';
import PlaylistInput from './components/PlaylistInput';
import PlaylistResults from './components/PlaylistResults';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import RecentHistory from './components/RecentHistory';
import FavoritesList from './components/FavoritesList';
import LandingPanel from './components/LandingPanel';
import MultiUrlInput from './components/MultiUrlInput';
import MergeUrlInput from './components/MergeUrlInput';
import CompareResults from './components/CompareResults';
import MergeResults from './components/MergeResults';
import { AppMode, YouTubePlaylist, MergedPlaylistResult } from './types/youtube';
import {
  extractPlaylistId, fetchPlaylistInfo, fetchMultiplePlaylists,
  mergePlaylists, YouTubeApiError,
} from './services/youtube';
import {
  saveToHistory, getHistory, clearHistory,
  getFavorites, clearFavorites, removeFavorite, PlaylistHistoryEntry,
} from './services/storage';
import { useLanguage } from './contexts/LanguageContext';
import { useToast } from './contexts/ToastContext';
import { getCachedPlaylist } from './services/playlistCache';

type ViewState =
  | { type: 'landing' }
  | { type: 'loading'; message?: string }
  | { type: 'error'; message: string; retry?: () => void }
  | { type: 'analyze'; playlist: YouTubePlaylist; url: string; fromCache?: boolean; cachedAt?: number }
  | { type: 'compare'; playlists: [YouTubePlaylist, YouTubePlaylist] }
  | { type: 'merge'; result: MergedPlaylistResult };

function AppContent() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [mode, setMode] = useState<AppMode>('analyze');
  const [view, setView] = useState<ViewState>({ type: 'landing' });
  const [history, setHistory] = useState<PlaylistHistoryEntry[]>(getHistory);
  const [favorites, setFavorites] = useState<PlaylistHistoryEntry[]>(getFavorites);

  const refreshLists = () => {
    setHistory(getHistory());
    setFavorites(getFavorites());
  };

  const handleAnalyze = async (url: string, forceRefresh = false) => {
    const id = extractPlaylistId(url);
    if (!id) { setView({ type: 'error', message: t('invalidUrl') }); return; }

    if (!forceRefresh) {
      const cached = await getCachedPlaylist(id);
      if (cached) {
        saveToHistory(cached.playlist, url);
        refreshLists();
        setView({
          type: 'analyze',
          playlist: cached.playlist,
          url,
          fromCache: true,
          cachedAt: cached.cachedAt,
        });
        toast.info(t('loadedFromCache'));
        return;
      }
    }

    setView({ type: 'loading' });
    try {
      const { playlist, fromCache, cachedAt } = await fetchPlaylistInfo(id, { forceRefresh });
      saveToHistory(playlist, url);
      refreshLists();
      setView({ type: 'analyze', playlist, url, fromCache, cachedAt });
      if (fromCache) toast.info(t('loadedFromCache'));
      else if (forceRefresh) toast.success(t('dataRefreshed'));
    } catch (err) {
      const msg = err instanceof YouTubeApiError
        ? (err.code === 'QUOTA' ? t('apiQuota') : err.message)
        : t('apiError');
      setView({ type: 'error', message: msg, retry: () => handleAnalyze(url, forceRefresh) });
    }
  };

  const handleCompare = async (urls: string[]) => {
    setView({ type: 'loading' });
    try {
      const results = await fetchMultiplePlaylists(urls);
      if (results.length < 2) throw new Error('Need 2 playlists');
      const playlists = results.map((r) => r.playlist);
      playlists.forEach((p, i) => saveToHistory(p, urls[i]));
      refreshLists();
      if (results.every((r) => r.fromCache)) toast.info(t('loadedFromCache'));
      setView({ type: 'compare', playlists: [playlists[0], playlists[1]] });
    } catch (err) {
      const msg = err instanceof YouTubeApiError ? err.message : t('apiError');
      setView({ type: 'error', message: msg, retry: () => handleCompare(urls) });
    }
  };

  const handleMerge = async (urls: string[]) => {
    setView({ type: 'loading' });
    try {
      const results = await fetchMultiplePlaylists(urls);
      const playlists = results.map((r) => r.playlist);
      playlists.forEach((p, i) => saveToHistory(p, urls[i]));
      refreshLists();
      if (results.every((r) => r.fromCache)) toast.info(t('loadedFromCache'));
      setView({ type: 'merge', result: mergePlaylists(playlists) });
    } catch (err) {
      const msg = err instanceof YouTubeApiError ? err.message : t('apiError');
      setView({ type: 'error', message: msg, retry: () => handleMerge(urls) });
    }
  };

  const reset = () => {
    setView({ type: 'landing' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasResults = view.type === 'analyze' || view.type === 'compare' || view.type === 'merge';

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header compact={hasResults} />

      <main className="flex flex-1 flex-col">
        {view.type === 'landing' && (
          <>
            <LandingHero />
            <LandingPanel mode={mode} onModeChange={setMode}>
              {mode === 'analyze' && <PlaylistInput onSubmit={handleAnalyze} loading={false} />}
              {mode === 'compare' && (
                <MultiUrlInput count={2} onSubmit={handleCompare} loading={false} submitLabel={t('compare')} />
              )}
              {mode === 'merge' && <MergeUrlInput onSubmit={handleMerge} loading={false} />}
            </LandingPanel>
            <FavoritesList
              favorites={favorites}
              onSelect={handleAnalyze}
              onRemove={(id) => { removeFavorite(id); setFavorites(getFavorites()); }}
              onClear={() => { clearFavorites(); setFavorites([]); }}
            />
            <RecentHistory
              history={history}
              onSelect={handleAnalyze}
              onClear={() => { clearHistory(); setHistory([]); }}
            />
          </>
        )}

        {view.type === 'loading' && <LoadingState />}
        {view.type === 'error' && (
          <ErrorState error={view.message} onRetry={view.retry ?? reset} />
        )}
        {view.type === 'analyze' && (
          <PlaylistResults
            key={view.playlist.id}
            playlist={view.playlist}
            playlistUrl={view.url}
            fromCache={view.fromCache}
            cachedAt={view.cachedAt}
            onRefresh={() => handleAnalyze(view.url, true)}
            onReset={reset}
          />
        )}
        {view.type === 'compare' && (
          <CompareResults playlists={view.playlists} onReset={reset} />
        )}
        {view.type === 'merge' && (
          <MergeResults result={view.result} onReset={reset} />
        )}

        <div className="mt-auto px-4 py-8 text-center print:hidden">
          <p className="text-xs text-zinc-400">{t('footerFree')}</p>
          <p className="mt-1 text-xs text-zinc-400">
            {t('builtBy')} <span className="font-medium text-zinc-600 dark:text-zinc-300">Shubham Malik</span>
          </p>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
