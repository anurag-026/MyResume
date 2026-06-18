import { Menu, GraduationCap } from 'lucide-react';
import type { InterviewData } from '../types';

interface HeaderProps {
  meta: InterviewData['meta'];
  onMenuClick: () => void;
}

export function Header({ meta, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-xl border-b border-border-subtle">
      <div className="flex items-center gap-4 px-4 sm:px-6 py-3.5">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-1 rounded-lg hover:bg-surface-overlay text-text-muted hover:text-text transition-colors"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-blue-700 items-center justify-center shadow-lg shadow-accent/20 shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold truncate">{meta.title}</h1>
            <p className="text-xs text-text-muted truncate hidden sm:block">{meta.subtitle}</p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-4 text-xs text-text-muted">
            <span>
              <strong className="text-text tabular-nums">{meta.totalQuestions}</strong> questions
            </span>
            <span>
              <strong className="text-success tabular-nums">{meta.totalWithAnswers}</strong> answered
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
