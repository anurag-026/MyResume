import { Star, AlertTriangle, ChevronRight, BookOpen } from 'lucide-react';
import type { Question } from '../types';
import { MarkdownContent } from './MarkdownContent';

interface QuestionCardProps {
  question: Question;
  isActive: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onToggle: () => void;
}

export function QuestionCard({
  question,
  isActive,
  isExpanded,
  onSelect,
  onToggle,
}: QuestionCardProps) {
  return (
    <article
      id={`q-${question.number}`}
      className={`group rounded-xl border transition-all duration-200 animate-fade-in ${
        isActive
          ? 'border-accent/60 bg-accent-muted/30 shadow-lg shadow-accent/5'
          : 'border-border-subtle bg-surface-raised hover:border-border hover:bg-surface-overlay'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-4 sm:p-5 flex items-start gap-3"
      >
        <span
          className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold tabular-nums ${
            isActive
              ? 'bg-accent text-white'
              : 'bg-surface-overlay text-text-muted group-hover:text-text'
          }`}
        >
          {question.number}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
            {question.starred && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide bg-star/15 text-star">
                <Star className="w-2.5 h-2.5 fill-star" />
                Frequent
              </span>
            )}
            {question.trap && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide bg-trap/15 text-trap">
                <AlertTriangle className="w-2.5 h-2.5" />
                Trap
              </span>
            )}
            {question.subsection && (
              <span className="text-[10px] text-text-muted truncate max-w-[200px]">
                {question.subsection}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-text font-medium pr-2">
            {question.text}
          </p>

          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-text-muted">
              §{question.sectionId} · {question.sectionTitle.split('(')[0].trim().slice(0, 40)}
              {question.sectionTitle.length > 40 ? '…' : ''}
            </span>
            {!question.hasAnswer && (
              <span className="text-xs text-trap/80">No answer yet</span>
            )}
          </div>
        </div>

        <ChevronRight
          className={`shrink-0 w-5 h-5 text-text-muted transition-transform duration-200 mt-1 ${
            isExpanded ? 'rotate-90' : ''
          }`}
        />
      </button>

      {isExpanded && (
        <div className="px-4 sm:px-5 pb-5 pt-0 border-t border-border-subtle/50">
          <div className="ml-12 pt-4">
            {question.hasAnswer ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Answer
                  </span>
                </div>
                <AnswerPanel question={question} />
              </>
            ) : (
              <p className="text-sm text-text-muted italic py-4">
                Answer not available for this question yet.
              </p>
            )}
            <button
              onClick={onSelect}
              className="mt-4 text-xs text-accent hover:text-accent-hover font-medium transition-colors"
            >
              Pin in sidebar →
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

function AnswerPanel({ question }: { question: Question }) {
  return <MarkdownContent content={question.answer} />;
}
