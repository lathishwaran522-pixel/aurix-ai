import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  HelpCircle,
  CheckCircle,
  XCircle,
  Sparkles,
  ArrowRight,
  Calculator,
  RefreshCw
} from 'lucide-react';
import { MathRenderer } from '../assistant/MathRenderer';

export const StudentWorkspace: React.FC = () => {
  const [curriculum, setCurriculum] = useState('CBSE');
  const [gradeLevel, setGradeLevel] = useState('Class 11 / 12 Commerce');
  const [explanationLevel, setExplanationLevel] = useState<'beginner' | 'intermediate' | 'advanced' | 'professional'>('intermediate');
  const [activeSubject, setActiveSubject] = useState<'accountancy' | 'economics' | 'business' | 'statistics'>('accountancy');

  // Interactive Quiz State
  const quizQuestions = [
    {
      id: 1,
      subject: 'accountancy',
      question: 'According to the Dual Aspect Concept in Accounting, which equation holds true universally?',
      options: [
        'Assets = Liabilities + Capital',
        'Assets = Liabilities - Capital',
        'Capital = Assets + Liabilities',
        'Liabilities = Assets + Capital'
      ],
      correct: 0,
      explanation: 'Under the fundamental balance sheet equation, total economic resources owned (Assets) are financed by claims of outsiders (Liabilities) and the owner (Capital/Equity). Thus Assets = Liabilities + Capital.'
    },
    {
      id: 2,
      subject: 'accountancy',
      question: 'Which of the following errors is NOT disclosed by a Trial Balance?',
      options: [
        'Posting an amount to the wrong side of an account',
        'Error of complete omission of a transaction',
        'Wrong casting of subsidiary books',
        'Arithmetical error in balancing a ledger'
      ],
      correct: 1,
      explanation: 'When a transaction is completely omitted from the journal and ledger, both debit and credit aspects are omitted equally, so the Trial Balance totals will still agree.'
    },
    {
      id: 3,
      subject: 'economics',
      question: 'If Marginal Propensity to Consume (MPC) is 0.75, what is the value of the Investment Multiplier (k)?',
      options: ['1.33', '2.5', '4.0', '0.25'],
      correct: 2,
      explanation: 'Formula: k = 1 / (1 - MPC). With MPC = 0.75, MPS = 0.25. Therefore, k = 1 / 0.25 = 4.0.'
    },
    {
      id: 4,
      subject: 'economics',
      question: 'National Income is represented by which macroeconomic aggregate?',
      options: ['GDP at MP', 'NNP at FC', 'NDP at FC', 'GNP at MP'],
      correct: 1,
      explanation: 'National Income is universally defined as Net National Product at Factor Cost (NNP_fc).'
    }
  ];

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = quizQuestions[currentQuizIndex];

  const handleSelectAnswer = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing after select
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === currentQ.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1);
    } else {
      setCurrentQuizIndex(0);
      setScore(0);
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-emerald-500/30 shadow-[0_0_30px_rgba(52,211,153,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            COMMERCE ACADEMIC INTELLIGENCE SUITE
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            Student Commerce Learning Lab
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            NCERT, CBSE & ICSE commerce pedagogy with step-by-step accounting numerical solvers, practice quizzes, and verified formula derivations.
          </p>
        </div>

        {/* Configuration Pills */}
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <select
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-aurix-card border border-aurix-border text-aurix-cyan focus:outline-none"
          >
            <option value="CBSE">CBSE Board</option>
            <option value="NCERT">NCERT Standard</option>
            <option value="ICSE">ISC / ICSE</option>
            <option value="COLLEGE">B.Com / University</option>
          </select>

          <select
            value={explanationLevel}
            onChange={(e) => setExplanationLevel(e.target.value as any)}
            className="px-3 py-1.5 rounded-xl bg-aurix-card border border-aurix-border text-aurix-sakura focus:outline-none capitalize"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="professional">Professional</option>
          </select>
        </div>
      </div>

      {/* Subject Navigation */}
      <div className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono overflow-x-auto pb-1">
        {[
          { id: 'accountancy', label: 'Financial Accountancy' },
          { id: 'economics', label: 'Macro & Micro Economics' },
          { id: 'business', label: 'Business Studies' },
          { id: 'statistics', label: 'Commerce Statistics' },
        ].map((sub) => (
          <button
            key={sub.id}
            onClick={() => setActiveSubject(sub.id as any)}
            className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
              activeSubject === sub.id
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-aurix-muted hover:text-aurix-white'
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      {/* Two Column Section: Quick Concept Solver & Interactive Practice Quiz */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Core Educational Concepts & Solver Highlights */}
        <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Core Syllabus Concepts ({curriculum})
            </h3>
            <span className="text-[10px] text-aurix-muted font-mono">{gradeLevel}</span>
          </div>

          <div className="space-y-3 text-xs">
            {activeSubject === 'accountancy' && (
              <>
                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">Accounting Equation & Double Entry</div>
                  <p className="text-aurix-muted mb-2">Every economic transaction impacts at least two accounts. Debit what comes in / expenses; Credit what goes out / gains.</p>
                  <div className="bg-aurix-bg/80 p-2 rounded text-emerald-300 font-mono text-[11px]">
                    <MathRenderer math="\text{Assets} = \text{Liabilities} + \text{Capital}" block={false} />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">Depreciation (Straight Line Method)</div>
                  <p className="text-aurix-muted mb-2">Uniform charge allocated over estimated economic life.</p>
                  <div className="bg-aurix-bg/80 p-2 rounded text-aurix-sakura font-mono text-[11px]">
                    <MathRenderer math="\text{Annual Dep} = \frac{\text{Cost} - \text{Scrap Value}}{\text{Useful Life in Years}}" block={false} />
                  </div>
                </div>
              </>
            )}

            {activeSubject === 'economics' && (
              <>
                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">National Income Aggregate Conversion</div>
                  <div className="bg-aurix-bg/80 p-2 rounded text-aurix-cyan font-mono text-[11px]">
                    <MathRenderer math="\text{NNP}_{\text{fc}} = \text{GDP}_{\text{mp}} - \text{Depreciation} - \text{NIT} + \text{NFIA}" block={false} />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">Price Elasticity of Demand (PED)</div>
                  <div className="bg-aurix-bg/80 p-2 rounded text-emerald-300 font-mono text-[11px]">
                    <MathRenderer math="E_d = \left|\frac{\% \Delta Q}{\% \Delta P}\right| = \left|\frac{\Delta Q}{\Delta P} \times \frac{P_1}{Q_1}\right|" block={false} />
                  </div>
                </div>
              </>
            )}

            {activeSubject === 'statistics' && (
              <>
                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">Karl Pearson's Correlation (r)</div>
                  <div className="bg-aurix-bg/80 p-2 rounded text-aurix-cyan font-mono text-[11px]">
                    <MathRenderer math="r = \frac{\sum (X - \bar{X})(Y - \bar{Y})}{\sqrt{\sum (X - \bar{X})^2 \sum (Y - \bar{Y})^2}}" block={false} />
                  </div>
                </div>
              </>
            )}

            {activeSubject === 'business' && (
              <>
                <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40">
                  <div className="font-semibold text-aurix-white mb-1">Forms of Business Organisation</div>
                  <p className="text-aurix-muted">Sole Proprietorship, Partnership (Partnership Act 1932), Hindu Undivided Family (HUF), Cooperative Society, and Joint Stock Company (Companies Act 2013).</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Interactive Practice Examination & Quiz Engine */}
        <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-aurix-sakura uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Adaptive Quiz Engine
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                Score: {score} / {quizQuestions.length}
              </span>
            </div>

            <div className="mb-2 text-[11px] font-mono text-aurix-muted">
              Question {currentQuizIndex + 1} of {quizQuestions.length}
            </div>

            <h4 className="text-sm font-semibold text-aurix-white mb-4 leading-snug">
              {currentQ.question}
            </h4>

            {/* Options */}
            <div className="space-y-2 mb-4">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'border-aurix-border/60 hover:border-aurix-cyan/50 hover:bg-aurix-card/80 text-aurix-muted hover:text-aurix-white';
                if (selectedOption !== null) {
                  if (idx === currentQ.correct) {
                    btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-semibold';
                  } else if (idx === selectedOption) {
                    btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-300 font-semibold';
                  } else {
                    btnStyle = 'opacity-40 border-aurix-border/30';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-sans transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && idx === currentQ.correct && (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                    {selectedOption === idx && idx !== currentQ.correct && (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Breakdown */}
            {showExplanation && (
              <div className="p-3.5 rounded-xl bg-aurix-card border border-aurix-border/50 text-xs animate-fadeIn">
                <span className="font-mono text-[10px] text-aurix-cyan font-bold uppercase tracking-wider block mb-1">
                  Concept Pedagogical Explanation:
                </span>
                <p className="text-aurix-muted leading-relaxed">{currentQ.explanation}</p>
              </div>
            )}
          </div>

          {/* Next Button */}
          {showExplanation && (
            <button
              onClick={handleNextQuestion}
              className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-aurix-primary to-aurix-cyan text-[#080D18] font-bold text-xs tracking-wider font-mono flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              {currentQuizIndex < quizQuestions.length - 1 ? 'NEXT QUESTION' : 'RESTART EXAM PRACTICE'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
