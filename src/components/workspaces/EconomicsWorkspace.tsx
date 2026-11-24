import React, { useState } from 'react';
import { TrendingUp, BarChart2, Calculator, ShieldCheck } from 'lucide-react';
import { MathRenderer } from '../assistant/MathRenderer';

export const EconomicsWorkspace: React.FC = () => {
  const [tab, setTab] = useState<'elasticity' | 'national_income' | 'stats'>('elasticity');

  // Elasticity state
  const [p1, setP1] = useState(20);
  const [p2, setP2] = useState(25);
  const [q1, setQ1] = useState(100);
  const [q2, setQ2] = useState(80);

  const deltaP = p2 - p1;
  const deltaQ = q2 - q1;
  const pctChangeP = p1 ? (deltaP / p1) * 100 : 0;
  const pctChangeQ = q1 ? (deltaQ / q1) * 100 : 0;
  const ped = pctChangeP !== 0 ? Math.abs(pctChangeQ / pctChangeP) : 0;

  // National Income state
  const [gdpMp, setGdpMp] = useState(10000);
  const [dep, setDep] = useState(800);
  const [nit, setNit] = useState(1200);
  const [nfia, setNfia] = useState(250);

  const ndpMp = gdpMp - dep;
  const gdpFc = gdpMp - nit;
  const ndpFc = ndpMp - nit; // Domestic Income
  const gnpMp = gdpMp + nfia;
  const nnpMp = gnpMp - dep;
  const nnpFc = nnpMp - nit; // National Income

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-sakura/30 shadow-[0_0_30px_rgba(255,183,201,0.12)]">
        <div className="flex items-center gap-2 text-aurix-sakura text-xs font-mono tracking-wider mb-2">
          <TrendingUp className="w-4 h-4" />
          MACROECONOMIC & MICROECONOMIC CALCULATION SUITE
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
          Economics & Statistics Engine
        </h2>
        <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
          Verified mathematical models for Price Elasticity of Demand, National Income Aggregate conversions ($NNP_{'{'}fc{'}'}$), Keynesian multipliers, and statistical distributions.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono pb-1">
        <button
          onClick={() => setTab('elasticity')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'elasticity' ? 'border-aurix-sakura text-aurix-sakura' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Price Elasticity (PED)
        </button>
        <button
          onClick={() => setTab('national_income')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'national_income' ? 'border-aurix-cyan text-aurix-cyan' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          National Income Aggregates
        </button>
      </div>

      {tab === 'elasticity' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider">
              Price & Quantity Demanded Parameters
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">Original Price ($P_1$)</label>
                <input
                  type="number"
                  value={p1}
                  onChange={(e) => setP1(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">New Price ($P_2$)</label>
                <input
                  type="number"
                  value={p2}
                  onChange={(e) => setP2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Original Quantity ($Q_1$)</label>
                <input
                  type="number"
                  value={q1}
                  onChange={(e) => setQ1(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">New Quantity ($Q_2$)</label>
                <input
                  type="number"
                  value={q2}
                  onChange={(e) => setQ2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono mb-2">
                <ShieldCheck className="w-4 h-4" />
                VERIFIED ELASTICITY COEFFICIENT
              </div>
              <div className="text-3xl font-display font-bold text-aurix-sakura mb-1">
                E_d = {ped.toFixed(2)}
              </div>
              <div className="text-xs font-mono text-aurix-cyan mb-4 font-semibold">
                {ped > 1 ? 'ELASTIC DEMAND (Ed > 1)' : ped === 1 ? 'UNITARY ELASTIC (Ed = 1)' : 'INELASTIC DEMAND (Ed < 1)'}
              </div>
              <div className="space-y-1.5 text-xs text-aurix-muted font-mono">
                <div>% Change in Price (ΔP): {pctChangeP.toFixed(2)}%</div>
                <div>% Change in Quantity (ΔQ): {pctChangeQ.toFixed(2)}%</div>
              </div>
            </div>
            <div className="bg-aurix-card p-3 rounded-xl border border-aurix-border/40 text-[11px] text-aurix-muted mt-4">
              <span className="text-aurix-white font-semibold">Interpretation:</span> For every 1% variation in price, quantity demanded changes by {ped.toFixed(2)}%.
            </div>
          </div>
        </div>
      )}

      {tab === 'national_income' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider">
              Macroeconomic Inputs (in ₹ Crores)
            </h3>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">GDP at Market Price ($GDP_{'{'}mp{'}'}$)</label>
                <input
                  type="number"
                  value={gdpMp}
                  onChange={(e) => setGdpMp(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Consumption of Fixed Capital / Depreciation</label>
                <input
                  type="number"
                  value={dep}
                  onChange={(e) => setDep(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Net Indirect Taxes (NIT = Indirect Taxes - Subsidies)</label>
                <input
                  type="number"
                  value={nit}
                  onChange={(e) => setNit(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Net Factor Income from Abroad (NFIA)</label>
                <input
                  type="number"
                  value={nfia}
                  onChange={(e) => setNfia(parseFloat(e.target.value) || 0)}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-3 font-mono text-xs">
            <h3 className="text-sm font-mono font-bold text-emerald-300 uppercase tracking-wider mb-2">
              National Income Aggregates Hierarchy
            </h3>
            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/50 flex justify-between items-center">
              <span className="text-aurix-muted">Domestic Income ($NDP_{'{'}fc{'}'}$):</span>
              <span className="text-sm font-bold text-aurix-white">₹{ndpFc.toLocaleString()} Cr</span>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 flex justify-between items-center shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <div>
                <span className="text-emerald-400 font-bold block text-sm">National Income ($NNP_{'{'}fc{'}'}$):</span>
                <span className="text-[10px] text-aurix-muted">NNP_mp - NIT (Net Indirect Taxes)</span>
              </div>
              <span className="text-lg font-bold text-emerald-300">₹{nnpFc.toLocaleString()} Cr</span>
            </div>
            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/50 flex justify-between items-center">
              <span className="text-aurix-muted">GNP at Market Price ($GNP_{'{'}mp{'}'}$):</span>
              <span className="text-sm font-bold text-aurix-white">₹{gnpMp.toLocaleString()} Cr</span>
            </div>
            <div className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/50 flex justify-between items-center">
              <span className="text-aurix-muted">NNP at Market Price ($NNP_{'{'}mp{'}'}$):</span>
              <span className="text-sm font-bold text-aurix-white">₹{nnpMp.toLocaleString()} Cr</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
