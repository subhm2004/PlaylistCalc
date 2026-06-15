import { YouTubePlaylist } from '../types/youtube';

const DB_NAME = 'playlistcalc';
const DB_VERSION = 1;
const STORE_NAME = 'playlists';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 30;

interface CacheEntry {
  playlistId: string;
  playlist: YouTubePlaylist;
  cachedAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'playlistId' });
      }
    };
  });
}

function idbRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function enforceMaxEntries(db: IDBDatabase) {
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  const entries = await idbRequest(store.getAll() as IDBRequest<CacheEntry[]>);
  if (entries.length <= MAX_ENTRIES) return;

  entries
    .sort((a, b) => a.cachedAt - b.cachedAt)
    .slice(0, entries.length - MAX_ENTRIES)
    .forEach((entry) => store.delete(entry.playlistId));

  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getCachedPlaylist(
  playlistId: string
): Promise<{ playlist: YouTubePlaylist; cachedAt: number } | null> {
  try {
    const db = await openDB();
    const entry = await idbRequest(
      db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(playlistId) as IDBRequest<CacheEntry | undefined>
    );
    if (!entry) return null;
    if (Date.now() - entry.cachedAt > CACHE_TTL_MS) {
      await deleteCachedPlaylist(playlistId);
      return null;
    }
    return { playlist: entry.playlist, cachedAt: entry.cachedAt };
  } catch {
    return null;
  }
}

export async function setCachedPlaylist(playlist: YouTubePlaylist): Promise<void> {
  try {
    const db = await openDB();
    const entry: CacheEntry = {
      playlistId: playlist.id,
      playlist,
      cachedAt: Date.now(),
    };
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(entry);
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    await enforceMaxEntries(db);
  } catch {
    // Cache write failure should not break the app
  }
}

export async function deleteCachedPlaylist(playlistId: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(playlistId);
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}

export function formatCacheAge(cachedAt: number, lang: 'en' | 'hi' = 'en'): string {
  const minutes = Math.floor((Date.now() - cachedAt) / 60_000);
  if (minutes < 1) return lang === 'hi' ? 'abhi' : 'just now';
  if (minutes < 60) return lang === 'hi' ? `${minutes} min pehle` : `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return lang === 'hi' ? `${hours} ghante pehle` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return lang === 'hi' ? `${days} din pehle` : `${days}d ago`;
}
