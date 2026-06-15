import { useState } from 'react';
import { ArrowRight, Link2, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { validatePlaylistUrl } from '../services/youtube';

interface PlaylistInputProps {
  onSubmit: (url: string) => void;
  loading: boolean;
}

export default function PlaylistInput({ onSubmit, loading }: PlaylistInputProps) {
  const { t } = useLanguage();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) { setError(t('emptyUrl')); return; }
    if (!validatePlaylistUrl(url)) { setError(t('invalidUrl')); return; }
    setError('');
    onSubmit(url);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {t('playlistUrl')}
        </label>
        <div className="relative">
          <Link2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="url"
            value={url}
            onChange={(e) => { setUrl(e.target.value); if (error) setError(''); }}
            placeholder="https://youtube.com/playlist?list=..."
            className={`input-field pl-10 ${error ? 'input-error' : ''}`}
            disabled={loading}
          />
        </div>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      <button type="submit" disabled={loading || !url.trim()} className="btn-primary w-full py-3.5 text-base">
        {loading ? (
          <><Loader2 className="h-4 w-4 animate-spin" />{t('analyzing')}</>
        ) : (
          <>{t('calculate')}<ArrowRight className="h-4 w-4" /></>
        )}
      </button>
    </form>
  );
}
