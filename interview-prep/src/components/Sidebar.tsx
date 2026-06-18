import { X, ChevronDown, Hash } from 'lucide-react';
import type { Section } from '../types';

interface SidebarProps {
  sections: Section[];
  activeSection: number | null;
  activeQuestion: number | null;
  onSectionClick: (id: number) => void;
  onQuestionClick: (num: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({
  sections,
  activeSection,
  activeQuestion,
  onSectionClick,
  onQuestionClick,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 sm:w-80 bg-surface-raised border-r border-border z-50 flex flex-col transition-transform duration-300 lg:relative lg:translate-x-0 lg:shrink-0 lg:h-full lg:z-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border-subtle shrink-0">
          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">Sections</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-surface-overlay text-text-muted hover:text-text transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto min-h-0 p-3 space-y-1">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <div key={section.id} className="animate-slide-in">
                <button
                  onClick={() => onSectionClick(section.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-sm transition-all ${
                    isActive
                      ? 'bg-accent-muted text-accent-hover font-medium'
                      : 'text-text-muted hover:text-text hover:bg-surface-overlay'
                  }`}
                >
                  <span
                    className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                      isActive ? 'bg-accent text-white' : 'bg-surface-overlay'
                    }`}
                  >
                    {section.id}
                  </span>
                  <span className="flex-1 truncate leading-tight">
                    {section.title.split('(')[0].trim()}
                  </span>
                  <span className="text-[10px] tabular-nums opacity-60 shrink-0">
                    {section.questions.length}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isActive ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isActive && (
                  <div className="ml-3 mt-1 mb-2 pl-3 border-l border-border-subtle space-y-0.5 max-h-48 overflow-y-auto overscroll-contain">
                    {section.questions.map((q) => (
                      <button
                        key={q.number}
                        onClick={() => onQuestionClick(q.number)}
                        className={`w-full text-left px-2 py-1.5 rounded-md text-xs transition-colors truncate ${
                          activeQuestion === q.number
                            ? 'bg-accent/20 text-accent-hover font-medium'
                            : 'text-text-muted hover:text-text hover:bg-surface-overlay'
                        }`}
                        title={q.text}
                      >
                        <span className="tabular-nums opacity-60 mr-1.5">#{q.number}</span>
                        {q.starred && <span className="text-star mr-0.5">★</span>}
                        {q.text.slice(0, 50)}
                        {q.text.length > 50 ? '…' : ''}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
