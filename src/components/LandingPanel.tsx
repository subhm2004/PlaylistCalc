import { ReactNode } from 'react';
import { AppMode } from '../types/youtube';
import ModeTabs from './ModeTabs';

interface LandingPanelProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  children: ReactNode;
}

export default function LandingPanel({ mode, onModeChange, children }: LandingPanelProps) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-10 pt-6 sm:px-6">
      <div className="card overflow-hidden">
        <div className="bg-zinc-50/50 p-4 dark:bg-zinc-800/30">
          <ModeTabs mode={mode} onChange={onModeChange} />
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
