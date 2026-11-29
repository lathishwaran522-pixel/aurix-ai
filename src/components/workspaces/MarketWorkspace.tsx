import React, { useState } from 'react';
import { LineChart, TrendingUp, TrendingDown, Search, Activity, BookOpen, AlertCircle } from 'lucide-react';

export const MarketWorkspace: React.FC = () => {
  const [symbol, setSymbol] = useState('RELIANCE');
  const [patternFilter, setPatternFilter] = useState('all');

  const stockData = {
    symbol: 'RELIANCE.NS',
    name: 'Reliance Industries Ltd.',
    instrumentType: 'Equity (Sample)',
    currency: 'INR (₹)',
    exchange: 'NSE',
    source: 'Static Educational Snapshot (Not Live)',
    asOfTimestamp: '2026-11-22 15:30:00',
    timezone: 'IST (UTC+05:30)',
    marketStatus: 'STALE / SAMPLE DATA — NOT LIVE',
    price: 2984.50,
    change: +34.20,
    changePct: +1.16,
    peRatio: 26.4,
    pbRatio: 2.1,
    marketCap: '₹20,18,500 Cr',
    roe: '9.4%',
    dividendYield: '0.34%',
    fiftyTwoWeekHigh: 3217.90,
    fiftyTwoWeekLow: 2220.30
  };

  const candlestickPatterns = [
    {
      name: 'Hammer Pattern',
      type: 'Bullish Reversal',
      description: 'Occurs at the bottom of a downtrend. Small body near the top of the range with a long lower shadow (at least 2x the body length) and little or no upper shadow.',
      implication: 'Sellers drove prices down during the session, but strong buying pressure rejected lower levels and pushed the price back up toward the open.'
    },
    {
      name: 'Bullish Engulfing',
      type: 'Bullish Reversal',
      description: 'A two-candle pattern where a small bearish candle is completely eclipsed/engulfed by a subsequent larger bullish candle.',
      implication: 'Indicates aggressive buyer dominance overtaking the preceding selling pressure.'
    },
    {
      name: 'Doji (Standard / Dragonfly / Gravestone)',
      type: 'Indecision',
      description: 'Open and close prices are virtually identical, producing a cross or plus sign appearance.',
      implication: 'Equilibrium between buyers and sellers; represents market hesitation before the next directional move.'
    },
    {
      name: 'Shooting Star',
      type: 'Bearish Reversal',
      description: 'Forms after an advance. Small real body near the session low, with a long upper wick and negligible lower shadow.',
      implication: 'Bulls attempted to push higher but were rejected by aggressive institutional selling.'
    }
  ];

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-cyan/40 shadow-[0_0_35px_rgba(0,217,255,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
            <LineChart className="w-4 h-4" />
            EQUITY RESEARCH & TECHNICAL PRICE ACTION INTELLIGENCE
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            Financial Market Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            Educational market analytics, candlestick pattern recognition, valuation multiples, and mutual fund / bond analysis. Zero fabricated live prices.
          </p>
        </div>

        <div className="text-[11px] font-mono text-amber-300 px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40">
          Status: {stockData.marketStatus}
        </div>
      </div>

      {/* Stale / Sample Data Metadata Bar */}
      <div role="status" className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-[11px] font-mono text-amber-200 flex flex-wrap gap-x-5 gap-y-1">
        <span><strong>Source:</strong> {stockData.source}</span>
        <span><strong>Instrument:</strong> {stockData.instrumentType}</span>
        <span><strong>Exchange:</strong> {stockData.exchange}</span>
        <span><strong>Currency:</strong> {stockData.currency}</span>
        <span><strong>As-of:</strong> {stockData.asOfTimestamp} {stockData.timezone}</span>
      </div>

      {/* Stock Overview Card */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-aurix-cyan">{stockData.symbol}</div>
            <h3 className="text-xl font-bold font-sans text-aurix-white">{stockData.name}</h3>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-mono text-aurix-white">₹{stockData.price.toFixed(2)}</div>
            <div className="text-xs font-mono text-emerald-400 flex items-center justify-end gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +{stockData.change.toFixed(2)} (+{stockData.changePct}%)
            </div>
          </div>
        </div>

        {/* Fundamental Multiples */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-3 border-t border-aurix-border/40">
          <div className="p-2.5 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <span className="text-aurix-muted block text-[10px]">P/E Ratio</span>
            <span className="text-aurix-white font-bold">{stockData.peRatio}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <span className="text-aurix-muted block text-[10px]">P/B Ratio</span>
            <span className="text-aurix-white font-bold">{stockData.pbRatio}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <span className="text-aurix-muted block text-[10px]">Return on Equity</span>
            <span className="text-emerald-400 font-bold">{stockData.roe}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <span className="text-aurix-muted block text-[10px]">52-Week Range</span>
            <span className="text-aurix-cyan font-bold">₹{stockData.fiftyTwoWeekLow} - ₹{stockData.fiftyTwoWeekHigh}</span>
          </div>
        </div>
      </div>

      {/* Candlestick Education Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          Technical Analysis & Candlestick Pattern Lexicon
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {candlestickPatterns.map((pat, idx) => (
            <div
              key={idx}
              className="glass-panel p-4 rounded-2xl border border-aurix-border hover:border-aurix-cyan/40 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-sans text-aurix-white">{pat.name}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  pat.type.includes('Bullish')
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : pat.type.includes('Bearish')
                    ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                }`}>
                  {pat.type}
                </span>
              </div>
              <p className="text-xs text-aurix-muted leading-relaxed font-sans">{pat.description}</p>
              <div className="p-2 rounded bg-aurix-card/80 border border-aurix-border/30 text-[11px] font-sans text-aurix-white">
                <span className="text-aurix-cyan font-semibold">Price Action Meaning: </span>
                {pat.implication}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
