import React from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, FileSpreadsheet, Sparkles } from 'lucide-react';
import { StructuredAccountingResult, VerificationInfo } from '../../types';
import { MathRenderer } from './MathRenderer';

interface ResponseStructureProps {
  structuredData?: StructuredAccountingResult;
  verification?: VerificationInfo;
  mode?: string;
}

export const ResponseStructure: React.FC<ResponseStructureProps> = ({
  structuredData,
  verification,
  mode = 'student',
}) => {
  if (!structuredData && !verification) return null;

  return (
    <div className="mt-4 space-y-3 font-sans">
      {/* Verification Badge */}
      {verification && (
        <div
          className={`p-3 rounded-lg border flex items-center justify-between text-xs font-mono ${
            verification.status === 'VERIFIED'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
              : verification.status === 'DISCREPANCY_DETECTED'
              ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
              : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {verification.status === 'VERIFIED' ? (
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            )}
            <span className="font-semibold tracking-wider">
              {verification.status === 'VERIFIED'
                ? 'INDEPENDENT CALCULATION ENGINE: VERIFIED'
                : 'VERIFICATION ATTENTION REQUIRED'}
            </span>
          </div>
          <span className="text-[11px] opacity-80">{verification.message}</span>
        </div>
      )}

      {structuredData && (
        <div className="space-y-3 bg-aurix-bg/60 p-4 rounded-xl border border-aurix-border/50 text-sm">
          {/* Given Information */}
          {structuredData.givenInformation && structuredData.givenInformation.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-aurix-cyan font-semibold mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-aurix-cyan" />
                1. Given Information
              </h4>
              <ul className="list-disc list-inside text-aurix-muted space-y-0.5 pl-2 text-xs">
                {structuredData.givenInformation.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Formula */}
          {structuredData.formula && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-aurix-sakura font-semibold mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-aurix-sakura" />
                2. Applicable Formula
              </h4>
              <div className="bg-aurix-card/80 p-2.5 rounded border border-aurix-border/40 font-mono text-xs text-aurix-white">
                <MathRenderer math={structuredData.formula} block={true} />
              </div>
            </div>
          )}

          {/* Table Data (Journal entries, balance sheets, ratios) */}
          {structuredData.tableData && (
            <div className="overflow-x-auto my-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-aurix-white font-semibold mb-2 flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-aurix-cyan" />
                Ledger / Financial Schedule
              </h4>
              <table className="w-full text-xs text-left border-collapse border border-aurix-border/40">
                <thead>
                  <tr className="bg-aurix-card text-aurix-cyan border-b border-aurix-border/40 font-mono">
                    {structuredData.tableData.headers.map((h, i) => (
                      <th key={i} className="py-2 px-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-aurix-border/30">
                  {structuredData.tableData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-aurix-card/40 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-1.5 px-3 text-aurix-muted font-mono">{cell}</td>
                      ))}
                    </tr>
                  ))}
                  {structuredData.tableData.totals && (
                    <tr className="bg-aurix-card/90 font-bold font-mono text-aurix-white border-t-2 border-aurix-cyan/50">
                      {structuredData.tableData.totals.map((tot, idx) => (
                        <td key={idx} className="py-2 px-3">{tot}</td>
                      ))}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Working Notes */}
          {structuredData.workingNotes && structuredData.workingNotes.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-aurix-muted font-semibold mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-aurix-muted" />
                Working Notes & Classification
              </h4>
              <ol className="list-decimal list-inside text-aurix-muted space-y-0.5 pl-2 text-xs">
                {structuredData.workingNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ol>
            </div>
          )}

          {/* Final Answer */}
          {structuredData.finalAnswer && (
            <div className="p-3 rounded-lg bg-aurix-primary/10 border border-aurix-primary/30 text-aurix-white font-medium text-xs sm:text-sm flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-aurix-cyan shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-xs text-aurix-cyan uppercase tracking-wider block font-semibold mb-0.5">
                  Final Verified Answer:
                </span>
                <span>{structuredData.finalAnswer}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
