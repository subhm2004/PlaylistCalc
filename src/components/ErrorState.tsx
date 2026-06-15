import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  const { t } = useLanguage();
  return (
    <div className="animate-fade-in mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="card p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/50">
          <AlertTriangle className="h-7 w-7 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          Couldn't load playlist
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{error}</p>
        <button onClick={onRetry} className="btn-primary mt-6">
          <RefreshCw className="h-4 w-4" />
          {t('tryAgain')}
        </button>
      </div>
    </div>
  );
}
