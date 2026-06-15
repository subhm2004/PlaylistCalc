import { AppMode } from '../types/youtube';
import { useLanguage } from '../contexts/LanguageContext';

interface ModeTabsProps {
  mode: AppMode;
  onChange: (mode: AppMode) => void;
}

export default function ModeTabs({ mode, onChange }: ModeTabsProps) {
  const { t } = useLanguage();
  const tabs: { id: AppMode; label: string }[] = [
    { id: 'analyze', label: t('modeAnalyze') },
    { id: 'compare', label: t('modeCompare') },
    { id: 'merge', label: t('modeMerge') },
  ];

  return (
    <div className="flex gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
            mode === tab.id
              ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
              : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
