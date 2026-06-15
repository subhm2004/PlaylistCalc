import { useState } from 'react';
import { ArrowRight, Link2, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { validatePlaylistUrl } from '../services/youtube';

interface MultiUrlInputProps {
  count: 2 | 3;
  onSubmit: (urls: string[]) => void;
  loading: boolean;
  submitLabel: string;
}

export default function MultiUrlInput({ count, onSubmit, loading, submitLabel }: MultiUrlInputProps) {
  const { t } = useLanguage();
  const [urls, setUrls] = useState<string[]>(Array(count).fill(''));
  const [error, setError] = useState('');

  const labels = count === 2
    ? [t('playlistUrlA'), t('playlistUrlB')]
    : [t('playlistUrlA'), t('playlistUrlB'), `${t('playlistUrl')} 3`];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filled = urls.filter((u) => u.trim());
    if (filled.length < count) {
      setError(`Enter all ${count} playlist URLs`);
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

  const updateUrl = (index: number, value: string) => {
    setUrls((prev) => prev.map((u, i) => (i === index ? value : u)));
    if (error) setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {urls.map((url, i) => (
        <div key={i}>
          <label className="mb-2 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {labels[i]}
          </label>
          <div className="relative">
            <Link2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="url"
              value={url}
              onChange={(e) => updateUrl(i, e.target.value)}
              placeholder="youtube.com/playlist?list=..."
              className={`input-field pl-10 ${error ? 'input-error' : ''}`}
              disabled={loading}
            />
          </div>
        </div>
      ))}
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full py-3">
        {loading ? (
          <><Loader2 className="h-4 w-4 animate-spin" />{t('analyzing')}</>
        ) : (
          <>{submitLabel}<ArrowRight className="h-4 w-4" /></>
        )}
      </button>
    </form>
  );
}
