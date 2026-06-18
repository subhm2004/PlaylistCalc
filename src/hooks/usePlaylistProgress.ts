import { useState, useEffect, useCallback, useMemo } from 'react';
import { YouTubeVideo } from '../types/youtube';
import { getWatchedIds, saveWatchedIds } from '../services/storage';

export function usePlaylistProgress(playlistId: string, videos: YouTubeVideo[]) {
  const [trackedPlaylistId, setTrackedPlaylistId] = useState(playlistId);
  const [watchedIds, setWatchedIds] = useState<Set<string>>(
    () => new Set(getWatchedIds(playlistId))
  );

  if (playlistId !== trackedPlaylistId) {
    setTrackedPlaylistId(playlistId);
    setWatchedIds(new Set(getWatchedIds(playlistId)));
  }

  useEffect(() => {
    saveWatchedIds(playlistId, Array.from(watchedIds));
  }, [playlistId, watchedIds]);

  const toggle = useCallback((videoId: string) => {
    setWatchedIds((prev) => {
      const next = new Set(prev);
      if (next.has(videoId)) next.delete(videoId);
      else next.add(videoId);
      return next;
    });
  }, []);

  const markAll = useCallback(() => {
    setWatchedIds(new Set(videos.map((v) => v.id)));
  }, [videos]);

  const clearAll = useCallback(() => {
    setWatchedIds(new Set());
  }, []);

  const stats = useMemo(() => {
    const watchedCount = watchedIds.size;
    const watchedDuration = videos
      .filter((v) => watchedIds.has(v.id))
      .reduce((sum, v) => sum + v.durationSeconds, 0);
    const totalDuration = videos.reduce((sum, v) => sum + v.durationSeconds, 0);
    const remainingDuration = totalDuration - watchedDuration;
    const progressPercent = videos.length
      ? Math.round((watchedCount / videos.length) * 100)
      : 0;

    return { watchedCount, watchedDuration, remainingDuration, progressPercent, totalDuration };
  }, [watchedIds, videos]);

  return { watchedIds, toggle, markAll, clearAll, ...stats };
}
