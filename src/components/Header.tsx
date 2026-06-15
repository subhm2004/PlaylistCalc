import { Youtube, Github, Sun, Moon, Languages } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  compact?: boolean;
}

export default function Header({ compact = false }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();

  return (
    <header
      className={`sticky top-0 z-50 bg-zinc-50 dark:bg-zinc-950 print:hidden ${
        compact ? 'border-b border-zinc-200 dark:border-zinc-800' : ''
      }`}
    >
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yt-red">
            <Youtube className="h-4 w-4 text-white" fill="white" />
          </div>
          <span className="font-bold text-zinc-900 dark:text-white">{t('appName')}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {lang === 'en' ? 'हिं' : 'EN'}
          </button>
          <a
            href="https://github.com/subhm2004/YouTube_Playlist_Calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Github className="h-4 w-4" />
          </a>
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
