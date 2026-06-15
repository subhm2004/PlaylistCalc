import { useState } from 'react';
import { ArrowRight, Link2, Loader2, Plus, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { validatePlaylistUrl } from '../services/youtube';

interface MergeUrlInputProps {
  onSubmit: (urls: string[]) => void;
  loading: boolean;
}

export default function MergeUrlInput({ onSubmit, loading }: MergeUrlInputProps) {
  const { t } = useLanguage();
  const [urls, setUrls] = useState(['', '']);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filled = urls.filter((u) => u.trim());
    if (filled.length < 2) {
      setError('Enter at least 2 playlist URLs');
      return;
    }
    for (const url of filled) {
      if (!validatePlaylistUrl(url)) {
        setError(t('invalidUrl'));
        return;
      }
    }
    setError('');
    onSubmit(filled);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {urls.map((url, i) => (
        <div key={i} className="flex gap-2">
          <div className="flex-1">
            <label className="mb-2 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Playlist {i + 1}
            </label>
            <div className="relative">
              <Link2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="url"
                value={url}
                onChange={(e) => {
                  setUrls((prev) => prev.map((u, j) => (j === i ? e.target.value : u)));
                  if (error) setError('');
                }}
                placeholder="youtube.com/playlist?list=..."
                className={`input-field pl-10 ${error ? 'input-error' : ''}`}
                disabled={loading}
              />
            </div>
          </div>
          {urls.length > 2 && (
            <button
              type="button"
              onClick={() => setUrls((prev) => prev.filter((_, j) => j !== i))}
              className="mt-7 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-400 hover:border-red-300 hover:text-red-500 dark:border-zinc-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ))}

      {urls.length < 3 && (
        <button
          type="button"
          onClick={() => setUrls((prev) => [...prev, ''])}
          className="btn-secondary w-full py-2.5 text-sm"
        >
          <Plus className="h-4 w-4" />
          {t('addPlaylist')}
        </button>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button type="submit" disabled={loading} className="btn-primary w-full py-3">
        {loading ? (
          <><Loader2 className="h-4 w-4 animate-spin" />{t('analyzing')}</>
        ) : (
          <>{t('merge')}<ArrowRight className="h-4 w-4" /></>
        )}
      </button>
    </form>
  );
}
