import React from 'react';
import {
  Cpu,
  ShieldCheck,
  Search,
  FileCheck,
  Activity,
  Zap,
  Sparkles,
  BookOpen,
  ChevronRight,
  Database
} from 'lucide-react';
import { AgentType, AIMode } from '../../types';

interface RightIntelligencePanelProps {
  activeAgent: AgentType;
  selectedModel: string;
  mode: AIMode;
  ragStatus?: { indexedDocs: number; activeQueryChunks: number; latencyMs: number };
  calcEngineStatus?: { verifiedCalculations: number; lastCheck: string };
  isOpen?: boolean;
}

export const RightIntelligencePanel: React.FC<RightIntelligencePanelProps> = ({
  activeAgent,
  selectedModel,
  mode,
  ragStatus = { indexedDocs: 14, activeQueryChunks: 4, latencyMs: 38 },
  calcEngineStatus = { verifiedCalculations: 128, lastCheck: 'Passed (Dr = Cr)' },
  isOpen = true,
}) => {
  if (!isOpen) return null;

  return (
    <aside className="hidden xl:flex flex-col w-72 h-full bg-[#0A101D]/70 backdrop-blur-xl border-l border-aurix-border/40 p-4 text-aurix-white overflow-y-auto shrink-0 space-y-4 text-xs font-mono">
      {/* Active AI Agent Status Card */}
      <div className="p-3.5 rounded-2xl bg-aurix-card/80 border border-aurix-cyan/30 shadow-[0_0_20px_rgba(0,217,255,0.12)]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-aurix-cyan uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-aurix-cyan" />
            Active Specialist Agent
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>
        <div className="text-sm font-bold font-sans text-aurix-white capitalize mb-1">
          {activeAgent} Agent
        </div>
        <div className="text-[11px] text-aurix-muted font-sans leading-relaxed">
          {activeAgent === 'supervisor' && 'Orchestrates intent classification & delegates to specialist agents.'}
          {activeAgent === 'accountancy' && 'Double-entry verification, journals, ledgers, trial balances & balance sheets.'}
          {activeAgent === 'economics' && 'Macroeconomics, national income aggregates & price elasticity.'}
          {activeAgent === 'finance' && 'Liquidity, solvency, profitability ratios & corporate DCF.'}
          {activeAgent === 'market' && 'Historical equity data, candlestick chart analysis & valuation ratios.'}
          {activeAgent === 'document' && 'Multi-format document parsing, OCR & table data extraction.'}
          {activeAgent === 'teacher' && 'Interactive NCERT/CBSE concept pedagogy, quizzes & practice evaluations.'}
          {activeAgent === 'verifier' && 'Independent mathematical integrity & debit/credit reconciliation.'}
        </div>
      </div>

      {/* Independent Calculation Engine Telemetry */}
      <div className="p-3.5 rounded-2xl bg-aurix-card/60 border border-aurix-border/50">
        <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] uppercase tracking-wider font-semibold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          Math & Accounting Engine
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex justify-between py-1 border-b border-aurix-border/30">
            <span className="text-aurix-muted">Engine Status:</span>
            <span className="text-emerald-400 font-semibold">Active & Deterministic</span>
          </div>
          <div className="flex justify-between py-1 border-b border-aurix-border/30">
            <span className="text-aurix-muted">Verified Checks:</span>
            <span className="text-aurix-white">{calcEngineStatus.verifiedCalculations}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-aurix-muted">Last Audit:</span>
            <span className="text-aurix-cyan truncate max-w-[110px]">{calcEngineStatus.lastCheck}</span>
          </div>
        </div>
      </div>

      {/* RAG Knowledge Retrieval Telemetry */}
      <div className="p-3.5 rounded-2xl bg-aurix-card/60 border border-aurix-border/50">
        <div className="flex items-center gap-1.5 text-aurix-cyan text-[10px] uppercase tracking-wider font-semibold mb-2">
          <Database className="w-3.5 h-3.5" />
          pgvector / RAG Index
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex justify-between py-1 border-b border-aurix-border/30">
            <span className="text-aurix-muted">Knowledge Docs:</span>
            <span className="text-aurix-white">{ragStatus.indexedDocs} sources</span>
          </div>
          <div className="flex justify-between py-1 border-b border-aurix-border/30">
            <span className="text-aurix-muted">Vector Match Chunks:</span>
            <span className="text-aurix-white">{ragStatus.activeQueryChunks} retrieved</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-aurix-muted">Retrieval Latency:</span>
            <span className="text-aurix-cyan">{ragStatus.latencyMs} ms</span>
          </div>
        </div>
      </div>

      {/* Active Model Telemetry */}
      <div className="p-3.5 rounded-2xl bg-aurix-card/60 border border-aurix-border/50">
        <div className="flex items-center gap-1.5 text-aurix-sakura text-[10px] uppercase tracking-wider font-semibold mb-2">
          <Cpu className="w-3.5 h-3.5" />
          Active Intelligence Model
        </div>
        <div className="text-xs font-semibold text-aurix-white truncate mb-1">
          {selectedModel}
        </div>
        <div className="flex items-center justify-between text-[10px] text-aurix-muted">
          <span>Inference Streaming:</span>
          <span className="text-emerald-400">Enabled</span>
        </div>
      </div>

      {/* System Health */}
      <div className="p-3.5 rounded-2xl bg-aurix-card/60 border border-aurix-border/50">
        <div className="flex items-center gap-1.5 text-aurix-muted text-[10px] uppercase tracking-wider font-semibold mb-2">
          <Activity className="w-3.5 h-3.5 text-aurix-cyan" />
          System Health
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[10px] text-aurix-muted mb-1">
              <span>FastAPI Gateway</span>
              <span className="text-emerald-400">99.98%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
              <div className="h-full bg-emerald-400 w-[99%]" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] text-aurix-muted mb-1">
              <span>Mathematical Engine</span>
              <span className="text-aurix-cyan">100%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
              <div className="h-full bg-aurix-cyan w-[100%]" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
