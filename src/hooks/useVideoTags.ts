import { useState, useEffect, useCallback } from 'react';
import { getVideoTags, saveVideoTags, VideoTag } from '../services/storage';

export function useVideoTags(playlistId: string) {
  const [trackedPlaylistId, setTrackedPlaylistId] = useState(playlistId);
  const [tags, setTags] = useState<Record<string, VideoTag>>(() => getVideoTags(playlistId));

  if (playlistId !== trackedPlaylistId) {
    setTrackedPlaylistId(playlistId);
    setTags(getVideoTags(playlistId));
  }

  useEffect(() => {
    saveVideoTags(playlistId, tags);
  }, [playlistId, tags]);

  const setTag = useCallback((videoId: string, tag: VideoTag) => {
    setTags((prev) => {
      const next = { ...prev };
      if (tag === null) delete next[videoId];
      else next[videoId] = tag;
      return next;
    });
  }, []);

  const cycleTag = useCallback((videoId: string) => {
    setTags((prev) => {
      const current = prev[videoId] ?? null;
      const next = { ...prev };
      if (current === null) next[videoId] = 'important';
      else if (current === 'important') next[videoId] = 'skip';
      else delete next[videoId];
      return next;
    });
  }, []);

  return { tags, setTag, cycleTag };
}
