import React, { useState } from 'react';
import { Briefcase, PieChart, ShieldCheck, DollarSign, Calculator, Layers } from 'lucide-react';

export const ProfessionalFinanceWorkspace: React.FC = () => {
  const [tab, setTab] = useState<'ratios' | 'tvm_sip' | 'breakeven'>('ratios');

  // Ratio analysis state
  const [curAssets, setCurAssets] = useState(2500000);
  const [curLiab, setCurLiab] = useState(1200000);
  const [inventory, setInventory] = useState(600000);
  const [totalDebt, setTotalDebt] = useState(4000000);
  const [equity, setEquity] = useState(6000000);
  const [revenue, setRevenue] = useState(15000000);
  const [netIncome, setNetIncome] = useState(1800000);

  const currentRatio = curLiab > 0 ? (curAssets / curLiab).toFixed(2) : '0';
  const quickRatio = curLiab > 0 ? ((curAssets - inventory) / curLiab).toFixed(2) : '0';
  const debtToEquity = equity > 0 ? (totalDebt / equity).toFixed(2) : '0';
  const netMargin = revenue > 0 ? ((netIncome / revenue) * 100).toFixed(2) : '0';
  const roe = equity > 0 ? ((netIncome / equity) * 100).toFixed(2) : '0';

  // SIP calculator state
  const [monthlySip, setMonthlySip] = useState(15000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [sipYears, setSipYears] = useState(10);

  const months = sipYears * 12;
  const i = expectedReturn / 100 / 12;
  const investedAmount = monthlySip * months;
  const fvSip = i > 0 ? Math.round(monthlySip * ((Math.pow(1 + i, months) - 1) / i) * (1 + i)) : investedAmount;
  const wealthGain = fvSip - investedAmount;

  // Break-even state
  const [fixedCosts, setFixedCosts] = useState(500000);
  const [spPerUnit, setSpPerUnit] = useState(150);
  const [vcPerUnit, setVcPerUnit] = useState(90);
  const contribution = spPerUnit - vcPerUnit;
  const bepUnits = contribution > 0 ? Math.round(fixedCosts / contribution) : 0;
  const bepValue = bepUnits * spPerUnit;

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-primary/40 shadow-[0_0_30px_rgba(22,119,255,0.15)]">
        <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
          <Briefcase className="w-4 h-4" />
          ENTERPRISE CORPORATE VALUATION & CAPITAL ARCHITECTURE
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
          Professional Corporate Finance Hub
        </h2>
        <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
          Institutional liquidity analysis, solvency stress testing, DuPont ROE decomposition, and discounted wealth compounding projection engines.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono pb-1">
        <button
          onClick={() => setTab('ratios')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'ratios' ? 'border-aurix-cyan text-aurix-cyan' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Financial Statement Ratios
        </button>
        <button
          onClick={() => setTab('tvm_sip')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'tvm_sip' ? 'border-aurix-sakura text-aurix-sakura' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Compounding & SIP Wealth Engine
        </button>
        <button
          onClick={() => setTab('breakeven')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'breakeven' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Break-Even & Margin of Safety
        </button>
      </div>

      {tab === 'ratios' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider">
              Balance Sheet & Income Inputs (₹)
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">Current Assets</label>
                <input
                  type="number"
                  value={curAssets}
                  onChange={(e) => setCurAssets(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Current Liabilities</label>
                <input
                  type="number"
                  value={curLiab}
                  onChange={(e) => setCurLiab(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Inventory / Stock</label>
                <input
                  type="number"
                  value={inventory}
                  onChange={(e) => setInventory(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Total Debt</label>
                <input
                  type="number"
                  value={totalDebt}
                  onChange={(e) => setTotalDebt(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Shareholder Equity</label>
                <input
                  type="number"
                  value={equity}
                  onChange={(e) => setEquity(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Total Revenue</label>
                <input
                  type="number"
                  value={revenue}
                  onChange={(e) => setRevenue(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-3 font-mono text-xs">
            <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider mb-2">
              Executive Ratio Scorecard
            </h3>
            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Current Ratio (Benchmark: 2.0:1)</span>
                <span className="text-[10px] text-aurix-darkMuted">Current Assets / Current Liabilities</span>
              </div>
              <span className={`text-base font-bold ${parseFloat(currentRatio) >= 1.5 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {currentRatio} : 1
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Quick / Acid-Test Ratio (Benchmark: 1.0:1)</span>
                <span className="text-[10px] text-aurix-darkMuted">(Current Assets - Inventory) / Liabilities</span>
              </div>
              <span className={`text-base font-bold ${parseFloat(quickRatio) >= 1.0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {quickRatio} : 1
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Debt-to-Equity Ratio</span>
                <span className="text-[10px] text-aurix-darkMuted">Total Debt / Total Equity</span>
              </div>
              <span className="text-base font-bold text-aurix-cyan">
                {debtToEquity} : 1
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Return on Equity (ROE)</span>
                <span className="text-[10px] text-aurix-darkMuted">(Net Income / Equity) * 100</span>
              </div>
              <span className="text-base font-bold text-aurix-sakura">
                {roe}%
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'tvm_sip' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider">
              SIP Compounding Parameters
            </h3>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">Monthly Investment (₹)</label>
                <input
                  type="number"
                  value={monthlySip}
                  onChange={(e) => setMonthlySip(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Expected Annual Return (%)</label>
                <input
                  type="number"
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Investment Horizon (Years)</label>
                <input
                  type="number"
                  value={sipYears}
                  onChange={(e) => setSipYears(parseInt(e.target.value) || 1)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between font-mono">
            <div>
              <div className="text-xs text-aurix-muted uppercase tracking-wider mb-1">
                Estimated Corpus at Maturity
              </div>
              <div className="text-3xl font-display font-bold text-emerald-400 mb-6">
                ₹{fvSip.toLocaleString()}
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between p-2.5 rounded-lg bg-aurix-card border border-aurix-border/40">
                  <span className="text-aurix-muted">Total Invested Principal:</span>
                  <span className="text-aurix-white font-semibold">₹{investedAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300">
                  <span>Estimated Wealth Gain:</span>
                  <span className="font-bold">+₹{wealthGain.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'breakeven' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-emerald-300 uppercase tracking-wider">
              Cost & Pricing Inputs
            </h3>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">Total Fixed Costs (₹)</label>
                <input
                  type="number"
                  value={fixedCosts}
                  onChange={(e) => setFixedCosts(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Selling Price Per Unit (₹)</label>
                <input
                  type="number"
                  value={spPerUnit}
                  onChange={(e) => setSpPerUnit(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Variable Cost Per Unit (₹)</label>
                <input
                  type="number"
                  value={vcPerUnit}
                  onChange={(e) => setVcPerUnit(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between font-mono">
            <div>
              <div className="text-xs text-aurix-cyan uppercase tracking-wider mb-2 font-bold">
                Break-Even Thresholds
              </div>
              <div className="p-4 rounded-xl bg-aurix-card/80 border border-aurix-border/40 mb-3">
                <span className="text-[11px] text-aurix-muted block mb-0.5">BEP (in physical units):</span>
                <span className="text-2xl font-bold text-aurix-white">{bepUnits.toLocaleString()} units</span>
              </div>
              <div className="p-4 rounded-xl bg-aurix-card/80 border border-aurix-border/40">
                <span className="text-[11px] text-aurix-muted block mb-0.5">BEP (in monetary sales value):</span>
                <span className="text-2xl font-bold text-emerald-400">₹{bepValue.toLocaleString()}</span>
              </div>
            </div>
            <div className="text-[11px] text-aurix-muted mt-4">
              Contribution Margin per Unit: <span className="text-aurix-white font-semibold">₹{contribution}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
