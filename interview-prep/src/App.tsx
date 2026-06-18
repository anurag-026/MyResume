import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import data from './data/interview-data.json';
import type { FilterType, InterviewData, Question } from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SearchBar } from './components/SearchBar';
import { QuestionCard } from './components/QuestionCard';
import { MarkdownContent } from './components/MarkdownContent';
import { ChevronUp, Expand, Shrink } from 'lucide-react';

const interviewData = data as InterviewData;

function matchesQuery(q: Question, query: string): boolean {
  if (!query) return true;
  const lower = query.toLowerCase();
  return (
    q.text.toLowerCase().includes(lower) ||
    q.answer.toLowerCase().includes(lower) ||
    q.sectionTitle.toLowerCase().includes(lower) ||
    (q.subsection?.toLowerCase().includes(lower) ?? false) ||
    String(q.number).includes(lower)
  );
}

function matchesFilter(q: Question, filter: FilterType): boolean {
  switch (filter) {
    case 'starred':
      return q.starred;
    case 'trap':
      return q.trap;
    case 'no-answer':
      return !q.hasAnswer;
    default:
      return true;
  }
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<number | null>(1);
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandAll, setExpandAll] = useState(false);

  const filteredQuestions = useMemo(() => {
    return interviewData.allQuestions.filter(
      (q) => matchesQuery(q, query) && matchesFilter(q, filter)
    );
  }, [query, filter]);

  const displayedBySection = useMemo(() => {
    if (query || filter !== 'all') {
      return [{ section: null as null, questions: filteredQuestions }];
    }
    if (activeSection !== null) {
      const section = interviewData.sections.find((s) => s.id === activeSection);
      if (section) return [{ section, questions: section.questions }];
    }
    return interviewData.sections.map((section) => ({ section, questions: section.questions }));
  }, [query, filter, activeSection, filteredQuestions]);

  const mainRef = useRef<HTMLElement>(null);

  const scrollMainToTop = useCallback(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSectionClick = useCallback((id: number) => {
    setActiveSection((prev) => (prev === id ? null : id));
    setQuery('');
    setFilter('all');
    setSidebarOpen(false);
    scrollMainToTop();
  }, [scrollMainToTop]);

  const handleQuestionClick = useCallback((num: number) => {
    const q = interviewData.allQuestions.find((x) => x.number === num);
    if (q) {
      setActiveSection(q.sectionId);
      setActiveQuestion(num);
      setExpandedQuestions((prev) => new Set(prev).add(num));
      setSidebarOpen(false);
      setTimeout(() => {
        const el = document.getElementById(`q-${num}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  const toggleQuestion = useCallback((num: number) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
    setActiveQuestion(num);
  }, []);

  const handleExpandAll = useCallback(() => {
    if (expandAll) {
      setExpandedQuestions(new Set());
      setExpandAll(false);
    } else {
      const nums = filteredQuestions.map((q) => q.number);
      setExpandedQuestions(new Set(nums));
      setExpandAll(true);
    }
  }, [expandAll, filteredQuestions]);

  useEffect(() => {
    setExpandAll(false);
  }, [query, filter, activeSection]);

  const scrollToTop = scrollMainToTop;

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar
        sections={interviewData.sections}
        activeSection={activeSection}
        activeQuestion={activeQuestion}
        onSectionClick={handleSectionClick}
        onQuestionClick={handleQuestionClick}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <Header meta={interviewData.meta} onMenuClick={() => setSidebarOpen(true)} />

        <main ref={mainRef} className="flex-1 overflow-y-auto min-h-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            {!query && filter === 'all' && activeSection === null && (
              <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-accent-muted/50 to-surface-raised border border-border-subtle animate-fade-in">
                <MarkdownContent content={interviewData.intro} className="text-sm" />
              </div>
            )}

            <div className="mb-6 sticky top-0 z-20 -mx-4 px-4 sm:-mx-6 sm:px-6 py-3 bg-surface/90 backdrop-blur-lg border-b border-border-subtle/50 sm:rounded-xl sm:border sm:mx-0 sm:px-4">
              <SearchBar
                query={query}
                onQueryChange={setQuery}
                filter={filter}
                onFilterChange={setFilter}
                resultCount={filteredQuestions.length}
                totalCount={interviewData.meta.totalQuestions}
              />
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-text-muted">
                {query || filter !== 'all'
                  ? 'Search Results'
                  : activeSection !== null
                    ? `Section ${activeSection}`
                    : 'All Sections'}
              </h2>
              <button
                onClick={handleExpandAll}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-muted hover:text-text hover:bg-surface-overlay transition-colors"
              >
                {expandAll ? (
                  <>
                    <Shrink className="w-3.5 h-3.5" /> Collapse all
                  </>
                ) : (
                  <>
                    <Expand className="w-3.5 h-3.5" /> Expand all
                  </>
                )}
              </button>
            </div>

            <div className="space-y-8">
              {displayedBySection.map(({ section, questions }) => (
                <section key={section?.id ?? 'search'}>
                  {section && !query && filter === 'all' && activeSection === null && (
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border-subtle">
                      <span className="w-8 h-8 rounded-lg bg-accent-muted flex items-center justify-center text-sm font-bold text-accent">
                        {section.id}
                      </span>
                      <div>
                        <h2 className="text-lg font-semibold">{section.title}</h2>
                        <p className="text-xs text-text-muted">{section.questions.length} questions</p>
                      </div>
                    </div>
                  )}

                  {section?.extraContent && (
                    <div className="mb-6 p-4 rounded-xl bg-surface-overlay border border-border-subtle">
                      <MarkdownContent content={section.extraContent} />
                    </div>
                  )}

                  <div className="space-y-3">
                    {questions.length === 0 ? (
                      <p className="text-center py-12 text-text-muted">No questions match your search.</p>
                    ) : (
                      questions.map((q) => (
                        <QuestionCard
                          key={q.number}
                          question={q}
                          isActive={activeQuestion === q.number}
                          isExpanded={expandedQuestions.has(q.number)}
                          onSelect={() => setActiveQuestion(q.number)}
                          onToggle={() => toggleQuestion(q.number)}
                        />
                      ))
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </main>

        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-accent text-white shadow-lg shadow-accent/30 hover:bg-accent-hover transition-all hover:scale-105 z-20"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
