import { useState, useEffect, useCallback } from 'react';
import { getVideoNotes, saveVideoNotes } from '../services/storage';

export function useVideoNotes(playlistId: string) {
  const [trackedPlaylistId, setTrackedPlaylistId] = useState(playlistId);
  const [notes, setNotes] = useState<Record<string, string>>(() => getVideoNotes(playlistId));

  if (playlistId !== trackedPlaylistId) {
    setTrackedPlaylistId(playlistId);
    setNotes(getVideoNotes(playlistId));
  }

  useEffect(() => {
    saveVideoNotes(playlistId, notes);
  }, [playlistId, notes]);

  const setNote = useCallback((videoId: string, text: string) => {
    setNotes((prev) => {
      const trimmed = text.trim();
      const next = { ...prev };
      if (!trimmed) delete next[videoId];
      else next[videoId] = text;
      return next;
    });
  }, []);

  return { notes, setNote };
}
