import React, { useState } from 'react';
import {
  BookOpenCheck,
  Plus,
  Trash2,
  ShieldCheck,
  AlertTriangle,
  FileSpreadsheet,
  Calculator
} from 'lucide-react';
import { ClientCalculationEngine } from '../../services/calculationEngine';

interface EntryRow {
  account: string;
  debit: number;
  credit: number;
}

export const AccountancyWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'journal' | 'depreciation'>('journal');

  // Journal entries & workflow metadata state
  const [journalDate, setJournalDate] = useState('2026-11-29');
  const [journalPeriod, setJournalPeriod] = useState('FY2026-Q3');
  const [journalRef, setJournalRef] = useState('JV-SAMPLE-001');
  const [workflowState, setWorkflowState] = useState<'draft' | 'posted' | 'reversed'>('draft');
  const [journalRows, setJournalRows] = useState<EntryRow[]>([
    { account: 'Cash / Bank A/c', debit: 50000, credit: 0 },
    { account: 'Capital A/c', debit: 0, credit: 50000 },
    { account: 'Furniture & Fixtures A/c', debit: 12000, credit: 0 },
    { account: 'Cash A/c', debit: 0, credit: 12000 },
    { account: 'Purchases A/c', debit: 25000, credit: 0 },
    { account: 'Creditors (Sample Supplier)', debit: 0, credit: 25000 },
  ]);

  const addJournalRow = () => {
    setJournalRows([...journalRows, { account: 'New Account', debit: 0, credit: 0 }]);
  };

  const removeRow = (index: number) => {
    setJournalRows(journalRows.filter((_, i) => i !== index));
  };

  const updateRow = (index: number, field: keyof EntryRow, val: any) => {
    const updated = [...journalRows];
    updated[index] = { ...updated[index], [field]: val };
    setJournalRows(updated);
  };

  const totalDebits = journalRows.reduce((sum, r) => sum + (Number(r.debit) || 0), 0);
  const totalCredits = journalRows.reduce((sum, r) => sum + (Number(r.credit) || 0), 0);
  const isBalanced = Math.abs(totalDebits - totalCredits) < 0.001 && totalDebits > 0;
  const hasMetadata = Boolean(journalDate.trim() && journalPeriod.trim() && journalRef.trim());

  // Depreciation Tool State
  const [depCost, setDepCost] = useState(100000);
  const [depScrap, setDepScrap] = useState(10000);
  const [depLife, setDepLife] = useState(5);
  const [depMethod, setDepMethod] = useState<'SLM' | 'WDV'>('SLM');
  const [depRateInput, setDepRateInput] = useState<string>('');

  let depResult: ReturnType<typeof ClientCalculationEngine.calculateDepreciation> | null = null;
  let depError: string | null = null;
  try {
    const parsedRate = depRateInput.trim() ? Number(depRateInput.trim()) : undefined;
    depResult = ClientCalculationEngine.calculateDepreciation(depCost, depScrap, depLife, depMethod, parsedRate);
  } catch (err: any) {
    depError = err?.message || 'Invalid depreciation parameters.';
  }

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-cyan/30 shadow-[0_0_30px_rgba(0,217,255,0.12)]">
        <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
          <BookOpenCheck className="w-4 h-4" />
          DETERMINISTIC DOUBLE-ENTRY &amp; DEPRECIATION ENGINE (SAMPLE WORKSHEET)
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
          Financial Accountancy Engine
        </h2>
        <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
          Interactive double-entry journal consistency checker and SLM/WDV depreciation scheduler with explicit formulas, rate provenance, and workflow states.
        </p>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Accountancy Tools" className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono overflow-x-auto pb-1">
        <button
          role="tab"
          aria-selected={activeTab === 'journal'}
          onClick={() => setActiveTab('journal')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
            activeTab === 'journal' ? 'border-aurix-cyan text-aurix-cyan' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Journal &amp; Consistency Check
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'depreciation'}
          onClick={() => setActiveTab('depreciation')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
            activeTab === 'depreciation' ? 'border-aurix-sakura text-aurix-sakura' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Depreciation Scheduler (SLM / WDV)
        </button>
      </div>

      {activeTab === 'journal' && (
        <div className="space-y-6">
          {/* Workflow & Audit Metadata */}
          <div className="glass-panel p-4 rounded-2xl border border-aurix-border grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div>
              <label htmlFor="jv-date" className="text-aurix-muted block mb-1">Posting Date</label>
              <input id="jv-date" type="date" value={journalDate} onChange={(e) => setJournalDate(e.target.value)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
            </div>
            <div>
              <label htmlFor="jv-period" className="text-aurix-muted block mb-1">Accounting Period</label>
              <input id="jv-period" type="text" value={journalPeriod} onChange={(e) => setJournalPeriod(e.target.value)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
            </div>
            <div>
              <label htmlFor="jv-ref" className="text-aurix-muted block mb-1">Voucher Reference</label>
              <input id="jv-ref" type="text" value={journalRef} onChange={(e) => setJournalRef(e.target.value)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
            </div>
            <div>
              <label htmlFor="jv-state" className="text-aurix-muted block mb-1">Workflow State</label>
              <select
                id="jv-state"
                value={workflowState}
                onChange={(e) => setWorkflowState(e.target.value as 'draft' | 'posted' | 'reversed')}
                disabled={!isBalanced || !hasMetadata}
                className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-cyan disabled:opacity-50"
              >
                <option value="draft">Draft</option>
                <option value="posted">Posted</option>
                <option value="reversed">Reversed</option>
              </select>
            </div>
          </div>

          {/* Consistency Check Banner */}
          <div
            role="status"
            aria-live="polite"
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono ${
              isBalanced
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {isBalanced ? <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" /> : <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />}
              <div>
                <span className="font-bold text-sm block">
                  {isBalanced
                    ? `CONSISTENCY CHECK: BALANCED (Debit = Credit) • State: ${workflowState.toUpperCase()}`
                    : 'UNBALANCED JOURNAL DETECTED'}
                </span>
                <span className="text-[11px] text-aurix-muted">
                  Arithmetic equality checks Dr = Cr only; human/audit review is still required for account classification and source authorization.
                </span>
              </div>
            </div>
            <span className="shrink-0">
              Debits: ₹{totalDebits.toLocaleString()} | Credits: ₹{totalCredits.toLocaleString()} | Diff: ₹{Math.abs(totalDebits - totalCredits).toLocaleString()}
            </span>
          </div>

          {/* Table Container */}
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border overflow-x-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-aurix-cyan" />
                Journal Entries Ledger (Sample Data)
              </h3>
              <button
                onClick={addJournalRow}
                className="px-3 py-1.5 rounded-xl bg-aurix-cyan/15 hover:bg-aurix-cyan/25 border border-aurix-cyan/40 text-aurix-cyan text-xs font-mono flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Account
              </button>
            </div>

            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-aurix-card/80 text-aurix-cyan border-b border-aurix-border font-mono">
                  <th className="py-2.5 px-3">Account Head</th>
                  <th className="py-2.5 px-3 text-right">Debit (Dr. ₹)</th>
                  <th className="py-2.5 px-3 text-right">Credit (Cr. ₹)</th>
                  <th className="py-2.5 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aurix-border/30 font-mono">
                {journalRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-aurix-card/40 transition-colors">
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        aria-label={`Account head row ${idx + 1}`}
                        value={row.account}
                        onChange={(e) => updateRow(idx, 'account', e.target.value)}
                        className="w-full bg-aurix-bg/70 px-2 py-1 rounded border border-aurix-border/40 text-aurix-white focus:outline-none focus:border-aurix-cyan text-xs font-sans"
                      />
                    </td>
                    <td className="py-2 px-3 text-right">
                      <input
                        type="number"
                        aria-label={`Debit amount row ${idx + 1}`}
                        value={row.debit || ''}
                        onChange={(e) => updateRow(idx, 'debit', parseFloat(e.target.value) || 0)}
                        className="w-28 bg-aurix-bg/70 px-2 py-1 rounded border border-aurix-border/40 text-emerald-300 text-right focus:outline-none focus:border-aurix-cyan text-xs"
                      />
                    </td>
                    <td className="py-2 px-3 text-right">
                      <input
                        type="number"
                        aria-label={`Credit amount row ${idx + 1}`}
                        value={row.credit || ''}
                        onChange={(e) => updateRow(idx, 'credit', parseFloat(e.target.value) || 0)}
                        className="w-28 bg-aurix-bg/70 px-2 py-1 rounded border border-aurix-border/40 text-aurix-sakura text-right focus:outline-none focus:border-aurix-cyan text-xs"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <button
                        onClick={() => removeRow(idx)}
                        aria-label={`Delete row ${idx + 1}`}
                        className="p-1 hover:text-rose-400 text-aurix-muted transition-colors"
                        title="Delete row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-aurix-card/90 font-bold border-t-2 border-aurix-cyan/50 text-sm">
                  <td className="py-3 px-3 text-aurix-white">TOTAL SUM</td>
                  <td className="py-3 px-3 text-right text-emerald-300">₹{totalDebits.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right text-aurix-sakura">₹{totalCredits.toLocaleString()}</td>
                  <td className="py-3 px-3 text-center">
                    {isBalanced ? <span className="text-emerald-400 text-xs">✓ Balanced</span> : <span className="text-rose-400 text-xs">✗ Unbalanced</span>}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'depreciation' && (
        <div className="space-y-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border">
            <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Depreciation Asset Parameters
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-xs font-mono">
              <div>
                <label htmlFor="dep-cost" className="text-aurix-muted block mb-1">Asset Cost (₹)</label>
                <input id="dep-cost" type="number" value={depCost} onChange={(e) => setDepCost(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="dep-scrap" className="text-aurix-muted block mb-1">Salvage Value (₹)</label>
                <input id="dep-scrap" type="number" value={depScrap} onChange={(e) => setDepScrap(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="dep-life" className="text-aurix-muted block mb-1">Useful Life (Years)</label>
                <input id="dep-life" type="number" value={depLife} onChange={(e) => setDepLife(parseInt(e.target.value, 10) || 0)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="dep-method" className="text-aurix-muted block mb-1">Method</label>
                <select id="dep-method" value={depMethod} onChange={(e) => setDepMethod(e.target.value as 'SLM' | 'WDV')} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-cyan">
                  <option value="SLM">Straight Line (SLM)</option>
                  <option value="WDV">Written Down Value (WDV)</option>
                </select>
              </div>
              <div>
                <label htmlFor="dep-rate" className="text-aurix-muted block mb-1">Optional Rate (%)</label>
                <input id="dep-rate" type="number" step="0.1" placeholder="Auto-derived" value={depRateInput} onChange={(e) => setDepRateInput(e.target.value)} className="w-full bg-aurix-bg/80 p-2 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
            </div>
          </div>

          {depError ? (
            <div role="alert" className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs font-mono">
              {depError}
            </div>
          ) : depResult && (
            <>
              {/* Disclosures & Formulas */}
              <div className="glass-panel p-4 rounded-2xl border border-aurix-border/60 text-xs font-mono space-y-1.5 text-aurix-muted">
                <div><strong className="text-aurix-white">Applied Rate:</strong> {depResult.ratePct}% ({depResult.rateSource})</div>
                <div><strong className="text-aurix-white">Formula:</strong> {depResult.formula}</div>
                <div><strong className="text-aurix-white">SLM Reference Formula:</strong> Annual Dep = (Cost − Salvage) / Useful Life</div>
                <div><strong className="text-aurix-white">Rounding &amp; Salvage Policy:</strong> {depResult.roundingPolicy} {depResult.salvageHandling}</div>
                <div><strong className="text-amber-300">Method Limitations:</strong> {depResult.limitations}</div>
              </div>

              {/* Schedule Table */}
              <div className="glass-panel p-5 rounded-2xl border border-aurix-border overflow-x-auto">
                <h4 className="text-xs font-mono font-bold text-aurix-white uppercase tracking-wider mb-3">
                  Book Value Schedule ({depResult.method}) • Final BV: ₹{depResult.finalBookValue.toLocaleString()}
                </h4>
                <table className="w-full text-xs text-left border-collapse font-mono">
                  <thead>
                    <tr className="bg-aurix-card/80 text-aurix-cyan border-b border-aurix-border">
                      <th className="py-2.5 px-3">Year</th>
                      <th className="py-2.5 px-3 text-right">Opening Book Value (₹)</th>
                      <th className="py-2.5 px-3 text-right">Depreciation Charged (₹)</th>
                      <th className="py-2.5 px-3 text-right">Closing Book Value (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-aurix-border/30">
                    {depResult.schedule.map((row) => (
                      <tr key={row.year} className="hover:bg-aurix-card/40 transition-colors">
                        <td className="py-2 px-3 text-aurix-white font-bold">Year {row.year}</td>
                        <td className="py-2 px-3 text-right text-aurix-muted">₹{row.opening.toLocaleString()}</td>
                        <td className="py-2 px-3 text-right text-aurix-sakura font-semibold">₹{row.dep.toLocaleString()}</td>
                        <td className="py-2 px-3 text-right text-emerald-300 font-semibold">₹{row.closing.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
