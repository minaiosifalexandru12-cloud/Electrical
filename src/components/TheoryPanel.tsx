import { useState } from 'react';
import { Book, ChevronRight, ChevronDown, Zap, Shield, Wrench, AlertTriangle, Calculator, X } from 'lucide-react';
import { getTheoryTopics, getTheoryCategories, electricalTheory } from '../lib/electricalTheory';
import { cn } from '../lib/utils';

interface TheoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const TheoryPanel = ({ isOpen, onClose }: TheoryPanelProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const categories = getTheoryCategories();
  const topics = selectedCategory ? getTheoryTopics(selectedCategory) : [];
  const currentTopic = selectedTopic ? electricalTheory.find(t => t.id === selectedTopic) : null;

  const categoryIcons: Record<string, any> = {
    basics: Zap,
    protection: Shield,
    motors: Wrench,
    wiring: Calculator,
    safety: AlertTriangle
  };

  const categoryNames: Record<string, string> = {
    basics: 'Bazele Electrotehnicii',
    protection: 'Protecții Electrice',
    motors: 'Motoare Electrice',
    wiring: 'Instalații și Conductoare',
    safety: 'Siguranță și Normative'
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="relative z-10 w-[800px] max-w-[90vw] h-full bg-bg-card border-l border-border-primary shadow-2xl flex overflow-hidden">
        {/* Sidebar - Categories & Topics */}
        <div className="w-80 border-r border-border-secondary flex flex-col">
          {/* Header */}
          <div className="flex h-14 items-center justify-between border-b border-border-secondary px-4">
            <div className="flex items-center gap-2">
              <Book size={20} className="text-accent-blue" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-text-primary">Teorie</h2>
            </div>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-bg-tertiary hover:text-text-primary transition-all"
            >
              <X size={18} />
            </button>
          </div>

          {/* Categories List */}
          <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-industrial-800">
            {!selectedTopic ? (
              <>
                {/* Categories */}
                <div className="space-y-2">
                  {categories.map(category => {
                    const Icon = categoryIcons[category] || Zap;
                    const topicCount = getTheoryTopics(category).length;
                    const isExpanded = selectedCategory === category;

                    return (
                      <div key={category}>
                        <button
                          onClick={() => setSelectedCategory(isExpanded ? null : category)}
                          className={cn(
                            'w-full flex items-center gap-3 p-3 rounded-lg border transition-all',
                            isExpanded
                              ? 'border-accent-blue bg-accent-blue/10'
                              : 'border-border-secondary bg-bg-secondary hover:border-border-primary'
                          )}
                        >
                          <Icon size={18} className={cn(
                            isExpanded ? 'text-accent-blue' : 'text-text-muted'
                          )} />
                          <div className="flex-1 text-left">
                            <div className="text-[11px] font-bold text-text-primary uppercase">
                              {categoryNames[category] || category}
                            </div>
                            <div className="text-[9px] text-text-muted">
                              {topicCount} capitole
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronDown size={16} className="text-text-muted" />
                          ) : (
                            <ChevronRight size={16} className="text-text-muted" />
                          )}
                        </button>

                        {/* Topics for expanded category */}
                        {isExpanded && (
                          <div className="ml-4 mt-2 space-y-1">
                            {topics.map(topic => (
                              <button
                                key={topic.id}
                                onClick={() => setSelectedTopic(topic.id)}
                                className={cn(
                                  'w-full text-left p-2 rounded text-[10px] transition-all',
                                  selectedTopic === topic.id
                                    ? 'bg-accent-blue/20 text-accent-blue font-semibold'
                                    : 'text-text-secondary hover:bg-bg-tertiary'
                                )}
                              >
                                {topic.title}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Quick Access - All Topics */}
                <div className="mt-6">
                  <h3 className="text-[9px] font-bold uppercase tracking-wider text-text-muted mb-3">
                    Toate Capitolele
                  </h3>
                  <div className="space-y-1">
                    {electricalTheory.map(topic => (
                      <button
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic.id)}
                        className={cn(
                          'w-full text-left p-2 rounded text-[10px] transition-all flex items-center gap-2',
                          selectedTopic === topic.id
                            ? 'bg-accent-blue/20 text-accent-blue font-semibold'
                            : 'text-text-secondary hover:bg-bg-tertiary'
                        )}
                      >
                        <span className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          topic.category === 'basics' ? 'bg-yellow-500' :
                          topic.category === 'protection' ? 'bg-blue-500' :
                          topic.category === 'motors' ? 'bg-green-500' :
                          topic.category === 'wiring' ? 'bg-orange-500' :
                          'bg-red-500'
                        )} />
                        {topic.title}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* Topic List when topic selected */
              <>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="w-full flex items-center gap-2 p-2 mb-3 text-[10px] text-accent-blue hover:bg-accent-blue/10 rounded transition-all"
                >
                  <ChevronRight size={14} className="rotate-180" />
                  Înapoi la capitole
                </button>
                
                <div className="space-y-1">
                  {currentTopic?.content.map((section, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        const element = document.getElementById(`section-${idx}`);
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full text-left p-2 rounded text-[10px] text-text-secondary hover:bg-bg-tertiary transition-all"
                    >
                      {section.heading}
                    </button>
                  ))}
                </div>

                {currentTopic?.formulas && (
                  <div className="mt-4">
                    <h3 className="text-[9px] font-bold uppercase tracking-wider text-text-muted mb-2">
                      Formule ({currentTopic.formulas.length})
                    </h3>
                    {currentTopic.formulas.map((formula, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          const element = document.getElementById(`formula-${idx}`);
                          element?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full text-left p-2 rounded text-[10px] text-text-secondary hover:bg-bg-tertiary transition-all mb-1"
                      >
                        {formula.name}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex h-14 items-center justify-between border-b border-border-secondary px-6 bg-bg-secondary/50">
            {currentTopic ? (
              <>
                <div>
                  <h2 className="text-base font-bold text-text-primary">{currentTopic.title}</h2>
                  <p className="text-[9px] text-text-muted uppercase">
                    {categoryNames[currentTopic.category]}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="text-[10px] text-accent-blue hover:underline"
                >
                  ← Înapoi
                </button>
              </>
            ) : (
              <div className="text-text-muted text-sm">
                Selectează un capitol pentru a vedea conținutul
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-industrial-800">
            {currentTopic ? (
              <div className="space-y-6 max-w-3xl">
                {/* Formulas Section */}
                {currentTopic.formulas && currentTopic.formulas.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-accent-blue mb-3">
                      Formule
                    </h3>
                    {currentTopic.formulas.map((formula, idx) => (
                      <div
                        key={idx}
                        id={`formula-${idx}`}
                        className="rounded-xl border border-accent-blue/30 bg-accent-blue/5 p-4"
                      >
                        <h4 className="text-sm font-bold text-text-primary mb-2">{formula.name}</h4>
                        <div className="bg-bg-card rounded-lg p-4 mb-3 border border-border-secondary">
                          <code className="text-lg font-mono font-bold text-accent-blue">
                            {formula.equation}
                          </code>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {Object.entries(formula.variables).map(([symbol, desc]) => (
                            <div key={symbol} className="flex items-start gap-2">
                              <code className="text-[11px] font-mono font-bold text-accent-blue min-w-[40px]">
                                {symbol}
                              </code>
                              <span className="text-[10px] text-text-secondary">{desc}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-text-muted mb-2">{formula.description}</p>
                        {formula.example && (
                          <div className="bg-bg-secondary rounded p-2 border border-border-secondary">
                            <span className="text-[9px] font-bold text-text-muted uppercase">Exemplu:</span>
                            <p className="text-[10px] text-text-secondary mt-1">{formula.example}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Content Sections */}
                <div className="space-y-6">
                  {currentTopic.content.map((section, idx) => (
                    <div key={idx} id={`section-${idx}`} className="scroll-mt-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary mb-3 pb-2 border-b border-border-secondary">
                        {section.heading}
                      </h3>
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-[11px] text-text-secondary leading-relaxed mb-3">
                          {paragraph}
                        </p>
                      ))}
                      {section.bulletPoints && (
                        <ul className="space-y-1.5 my-3">
                          {section.bulletPoints.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2 text-[11px] text-text-secondary">
                              <span className="text-accent-blue mt-1">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.warning && (
                        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                          <div className="flex items-start gap-2">
                            <AlertTriangle size={14} className="text-red-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[9px] font-bold uppercase text-red-400">Avertisment</span>
                              <p className="text-[10px] text-red-300 mt-1">{section.warning}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      {section.note && (
                        <div className="mt-3 rounded-lg border border-accent-blue/30 bg-accent-blue/10 p-3">
                          <div className="flex items-start gap-2">
                            <div className="w-4 h-4 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center text-[9px] font-bold shrink-0">
                              i
                            </div>
                            <p className="text-[10px] text-accent-blue/80">{section.note}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Examples Section */}
                {currentTopic.examples && currentTopic.examples.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-border-secondary">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-accent-blue">
                      Exemple Practice
                    </h3>
                    {currentTopic.examples.map((example, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border-secondary bg-bg-secondary p-4"
                      >
                        <h4 className="text-sm font-bold text-text-primary mb-2">{example.title}</h4>
                        <div className="space-y-2">
                          <div>
                            <span className="text-[9px] font-bold uppercase text-text-muted">Problemă:</span>
                            <p className="text-[10px] text-text-secondary mt-1">{example.problem}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-bold uppercase text-text-muted">Rezolvare:</span>
                            <p className="text-[10px] text-text-secondary mt-1 whitespace-pre-line">{example.solution}</p>
                          </div>
                          <div className="rounded-lg bg-accent-green/10 border border-accent-green/30 p-2">
                            <span className="text-[9px] font-bold uppercase text-accent-green">Rezultat:</span>
                            <p className="text-[10px] text-accent-green/80 mt-1">{example.result}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Empty State */
              <div className="flex items-center justify-center h-full">
                <div className="text-center max-w-md">
                  <Book size={64} className="mx-auto mb-4 text-text-muted opacity-20" />
                  <h3 className="text-sm font-bold text-text-primary mb-2">
                    Teorie Electrică
                  </h3>
                  <p className="text-[11px] text-text-muted leading-relaxed">
                    Selectează un capitol din stânga pentru a învăța despre legile electrotehnicii, 
                    protecții electrice, motoare, instalații și normative.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {categories.map(category => {
                      const Icon = categoryIcons[category] || Zap;
                      return (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-tertiary border border-border-secondary hover:border-accent-blue transition-all"
                        >
                          <Icon size={14} className="text-text-muted" />
                          <span className="text-[10px] text-text-secondary">{categoryNames[category]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheoryPanel;
