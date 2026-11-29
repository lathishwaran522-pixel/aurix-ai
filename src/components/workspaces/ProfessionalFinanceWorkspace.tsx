import React, { useState } from 'react';
import { Briefcase, AlertCircle } from 'lucide-react';
import { ClientCalculationEngine } from '../../services/calculationEngine';

export const ProfessionalFinanceWorkspace: React.FC = () => {
  const [tab, setTab] = useState<'ratios' | 'tvm_sip' | 'breakeven'>('ratios');

  // Ratio analysis state
  const [curAssets, setCurAssets] = useState<string>('2500000');
  const [curLiab, setCurLiab] = useState<string>('1200000');
  const [inventory, setInventory] = useState<string>('600000');
  const [totalDebt, setTotalDebt] = useState<string>('4000000');
  const [equity, setEquity] = useState<string>('6000000');
  const [revenue, setRevenue] = useState<string>('15000000');
  const [netIncome, setNetIncome] = useState<string>('1800000');
  const [incomePeriod, setIncomePeriod] = useState<string>('FY2026');
  const [balancePeriod, setBalancePeriod] = useState<string>('FY2026');

  const parseOptNum = (v: string): number | null => {
    const trimmed = v.trim();
    if (!trimmed) return null;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : null;
  };

  const ratios = ClientCalculationEngine.calculateRatios({
    currentAssets: parseOptNum(curAssets),
    currentLiabilities: parseOptNum(curLiab),
    inventory: parseOptNum(inventory) ?? 0,
    totalDebt: parseOptNum(totalDebt),
    equity: parseOptNum(equity),
    revenue: parseOptNum(revenue),
    netIncome: parseOptNum(netIncome),
    incomePeriod,
    balancePeriod,
  });

  // SIP calculator state
  const [monthlySip, setMonthlySip] = useState(15000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [sipYears, setSipYears] = useState(10);
  const [sipTiming, setSipTiming] = useState<'beginning' | 'end'>('beginning');

  let sipResult: ReturnType<typeof ClientCalculationEngine.calculateSIP> | null = null;
  let sipError: string | null = null;
  try {
    sipResult = ClientCalculationEngine.calculateSIP(monthlySip, expectedReturn, sipYears, sipTiming);
  } catch (err: any) {
    sipError = err?.message || 'Invalid SIP parameters.';
  }

  // Break-even state
  const [fixedCosts, setFixedCosts] = useState(500000);
  const [spPerUnit, setSpPerUnit] = useState(150);
  const [vcPerUnit, setVcPerUnit] = useState(90);

  let bepResult: ReturnType<typeof ClientCalculationEngine.calculateBreakEven> | null = null;
  let bepError: string | null = null;
  try {
    bepResult = ClientCalculationEngine.calculateBreakEven(fixedCosts, spPerUnit, vcPerUnit);
  } catch (err: any) {
    bepError = err?.message || 'Invalid break-even inputs.';
  }

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-primary/40 shadow-[0_0_30px_rgba(22,119,255,0.15)]">
        <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
          <Briefcase className="w-4 h-4" />
          ENTERPRISE CORPORATE VALUATION &amp; CAPITAL ARCHITECTURE
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
          Professional Corporate Finance Hub
        </h2>
        <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
          Educational financial ratio analysis, hypothetical SIP scenarios, and exact/whole-unit break-even modeling with traceable formulas.
        </p>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Corporate Finance Calculators" className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono pb-1 overflow-x-auto">
        <button
          role="tab"
          aria-selected={tab === 'ratios'}
          onClick={() => setTab('ratios')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
            tab === 'ratios' ? 'border-aurix-cyan text-aurix-cyan' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Financial Statement Ratios
        </button>
        <button
          role="tab"
          aria-selected={tab === 'tvm_sip'}
          onClick={() => setTab('tvm_sip')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
            tab === 'tvm_sip' ? 'border-aurix-sakura text-aurix-sakura' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Compounding &amp; SIP Scenarios
        </button>
        <button
          role="tab"
          aria-selected={tab === 'breakeven'}
          onClick={() => setTab('breakeven')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
            tab === 'breakeven' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Break-Even Analysis
        </button>
      </div>

      {tab === 'ratios' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider">
              Balance Sheet &amp; Income Inputs (₹)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <label htmlFor="fin-ca" className="text-aurix-muted block mb-1">Current Assets</label>
                <input id="fin-ca" type="number" value={curAssets} onChange={(e) => setCurAssets(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-cl" className="text-aurix-muted block mb-1">Current Liabilities</label>
                <input id="fin-cl" type="number" value={curLiab} onChange={(e) => setCurLiab(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-inv" className="text-aurix-muted block mb-1">Inventory / Stock</label>
                <input id="fin-inv" type="number" value={inventory} onChange={(e) => setInventory(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-debt" className="text-aurix-muted block mb-1">Total Debt</label>
                <input id="fin-debt" type="number" value={totalDebt} onChange={(e) => setTotalDebt(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-eq" className="text-aurix-muted block mb-1">Shareholders' Equity</label>
                <input id="fin-eq" type="number" value={equity} onChange={(e) => setEquity(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-rev" className="text-aurix-muted block mb-1">Total Revenue</label>
                <input id="fin-rev" type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="fin-ni" className="text-aurix-muted block mb-1">Net Income (Income Statement)</label>
                <input id="fin-ni" type="number" value={netIncome} onChange={(e) => setNetIncome(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="fin-ip" className="text-aurix-muted block mb-1">Income Period</label>
                  <input id="fin-ip" type="text" value={incomePeriod} onChange={(e) => setIncomePeriod(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
                </div>
                <div>
                  <label htmlFor="fin-bp" className="text-aurix-muted block mb-1">Balance Period</label>
                  <input id="fin-bp" type="text" value={balancePeriod} onChange={(e) => setBalancePeriod(e.target.value)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-3 font-mono text-xs">
            <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider mb-2">
              Ratio Scorecard (Sample Defaults — Replace With Statement Figures)
            </h3>
            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Current Ratio (Benchmark: 2.0:1)</span>
                <span className="text-[10px] text-aurix-darkMuted">Current Assets / Current Liabilities</span>
              </div>
              <span className="text-base font-bold text-aurix-white">
                {ratios.currentRatio === 'Not calculated' ? 'Not calculated' : `${ratios.currentRatio} : 1`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Quick Ratio (Benchmark: 1.0:1)</span>
                <span className="text-[10px] text-aurix-darkMuted">(Current Assets − Inventory) / Current Liabilities</span>
              </div>
              <span className="text-base font-bold text-aurix-white">
                {ratios.quickRatio === 'Not calculated' ? 'Not calculated' : `${ratios.quickRatio} : 1`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 flex justify-between items-center">
              <div>
                <span className="text-aurix-muted block">Debt-to-Equity Ratio</span>
                <span className="text-[10px] text-aurix-darkMuted">Total Debt / Shareholders' Equity</span>
              </div>
              <span className="text-base font-bold text-aurix-cyan">
                {ratios.debtToEquity === 'Not calculated' ? 'Not calculated' : `${ratios.debtToEquity} : 1`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 space-y-1">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-aurix-muted block">Return on Equity (ROE)</span>
                  <span className="text-[10px] text-aurix-darkMuted">Period: {incomePeriod || 'Unspecified'} / {balancePeriod || 'Unspecified'}</span>
                </div>
                <span className={`text-base font-bold ${ratios.roe === 'Not calculated' ? 'text-amber-300' : 'text-aurix-sakura'}`}>
                  {ratios.roe}
                </span>
              </div>
              <p className="text-[10px] text-aurix-muted">{ratios.roeReason}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'tvm_sip' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider">
              SIP Scenario Parameters
            </h3>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label htmlFor="sip-amt" className="text-aurix-muted block mb-1">Monthly Investment (₹)</label>
                <input id="sip-amt" type="number" value={monthlySip} onChange={(e) => setMonthlySip(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="sip-rate" className="text-aurix-muted block mb-1">Hypothetical Annual Return (%)</label>
                <input id="sip-rate" type="number" step="0.1" value={expectedReturn} onChange={(e) => setExpectedReturn(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="sip-yrs" className="text-aurix-muted block mb-1">Investment Horizon (Years)</label>
                <input id="sip-yrs" type="number" step="0.5" value={sipYears} onChange={(e) => setSipYears(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="sip-timing" className="text-aurix-muted block mb-1">Contribution Timing</label>
                <select id="sip-timing" value={sipTiming} onChange={(e) => setSipTiming(e.target.value as 'beginning' | 'end')} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white">
                  <option value="beginning">Beginning of Month (Annuity Due)</option>
                  <option value="end">End of Month (Ordinary Annuity)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between font-mono space-y-4">
            {sipError ? (
              <div role="alert" className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {sipError}
              </div>
            ) : sipResult && (
              <>
                <div>
                  <div className="text-xs text-aurix-muted uppercase tracking-wider mb-1">
                    Hypothetical Maturity Scenario
                  </div>
                  <div className="text-3xl font-display font-bold text-emerald-400 mb-4">
                    ₹{sipResult.futureValue.toLocaleString()}
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between p-2.5 rounded-lg bg-aurix-card border border-aurix-border/40">
                      <span className="text-aurix-muted">Total Invested ({sipResult.months} months):</span>
                      <span className="text-aurix-white font-semibold">₹{sipResult.invested.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300">
                      <span>Hypothetical Gain:</span>
                      <span className="font-bold">+₹{sipResult.wealthGain.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-aurix-muted space-y-1 border-t border-aurix-border/40 pt-3">
                  <div><strong>Timing:</strong> {sipTiming === 'beginning' ? 'Beginning of each month' : 'End of each month'}</div>
                  <div><strong>Rate Conversion:</strong> {expectedReturn}% / 12 = {sipResult.monthlyRatePct}% per month ({sipResult.compoundingConvention})</div>
                  <div><strong>Excluded:</strong> {sipResult.excludedFactors}</div>
                  <div className="text-amber-300">{sipResult.disclaimer}</div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'breakeven' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-emerald-300 uppercase tracking-wider">
              Cost &amp; Pricing Inputs
            </h3>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label htmlFor="bep-fc" className="text-aurix-muted block mb-1">Total Fixed Costs (₹)</label>
                <input id="bep-fc" type="number" value={fixedCosts} onChange={(e) => setFixedCosts(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="bep-sp" className="text-aurix-muted block mb-1">Selling Price Per Unit (₹)</label>
                <input id="bep-sp" type="number" value={spPerUnit} onChange={(e) => setSpPerUnit(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
              <div>
                <label htmlFor="bep-vc" className="text-aurix-muted block mb-1">Variable Cost Per Unit (₹)</label>
                <input id="bep-vc" type="number" value={vcPerUnit} onChange={(e) => setVcPerUnit(parseFloat(e.target.value) || 0)} className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white" />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between font-mono space-y-3">
            {bepError ? (
              <div role="alert" className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {bepError}
              </div>
            ) : bepResult && (
              <>
                <div className="text-xs text-aurix-cyan uppercase tracking-wider font-bold">
                  Break-Even Thresholds
                </div>
                <div className="p-3.5 rounded-xl bg-aurix-card/80 border border-aurix-border/40">
                  <span className="text-[11px] text-aurix-muted block mb-0.5">Exact Mathematical Break-Even:</span>
                  <span className="text-xl font-bold text-aurix-white">{bepResult.exactBepUnits.toLocaleString()} units</span>
                  <span className="text-xs text-aurix-cyan block mt-0.5">Sales Value: ₹{bepResult.exactBepValue.toLocaleString()}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
                  <span className="text-[11px] text-emerald-300 block mb-0.5">Whole-Unit Operational Threshold (ceil):</span>
                  <span className="text-2xl font-bold text-emerald-300">{bepResult.wholeUnitThreshold.toLocaleString()} units</span>
                  <span className="text-xs text-emerald-200 block mt-0.5">Threshold Sales Value: ₹{bepResult.wholeUnitSalesValue.toLocaleString()}</span>
                </div>
                <div className="text-[11px] text-aurix-muted">
                  Contribution Margin: <span className="text-aurix-white font-semibold">₹{bepResult.contributionPerUnit}</span> • P/V Ratio: <span className="text-aurix-white font-semibold">{bepResult.pvRatioPct}%</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
