import React, { useState } from 'react';
import { FileText, Upload, CheckCircle2, FileSpreadsheet, Eye, Trash2, ShieldCheck, Database, Search } from 'lucide-react';
import { UploadedDoc } from '../../types';

export const DocumentWorkspace: React.FC = () => {
  const [docs, setDocs] = useState<UploadedDoc[]>([
    {
      id: 'doc-1',
      name: 'FY2026_Annual_Financial_Report.pdf',
      size: 2450000,
      type: 'application/pdf',
      uploadedAt: '2026-11-22',
      status: 'indexed',
      category: 'Corporate Finance',
      extractedSummary: 'Parsed Balance Sheet, Profit & Loss Statement, and Cash Flow statement. 24 ledger tables extracted.',
      tokenCount: 18400,
      isVerifiedKnowledge: true
    },
    {
      id: 'doc-2',
      name: 'Trial_Balance_Ledger_Transactions.xlsx',
      size: 420000,
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      uploadedAt: '2026-11-23',
      status: 'indexed',
      category: 'Accountancy',
      extractedSummary: '142 journal transactions extracted. Verified Debit == Credit condition in Trial Balance sheet.',
      tokenCount: 6200,
      isVerifiedKnowledge: true
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<UploadedDoc | null>(docs[0]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const newDoc: UploadedDoc = {
      id: `doc-${Date.now()}`,
      name: file.name,
      size: file.size,
      type: file.type || 'document',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'processing',
      category: 'User Document',
      extractedSummary: 'Document parsing in progress: OCR and table structuring...',
      tokenCount: 0
    };

    setDocs([newDoc, ...docs]);
    setSelectedDoc(newDoc);

    // Simulate pipeline: parse -> OCR -> chunk -> index
    setTimeout(() => {
      setDocs((prev) =>
        prev.map((d) =>
          d.id === newDoc.id
            ? {
                ...d,
                status: 'indexed',
                extractedSummary: 'Extraction completed. Text and tables vectorized into pgvector knowledge index.',
                tokenCount: Math.round(file.size / 30)
              }
            : d
        )
      );
    }, 2000);
  };

  const handleDelete = (id: string) => {
    setDocs(docs.filter((d) => d.id !== id));
    if (selectedDoc?.id === id) {
      setSelectedDoc(null);
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-primary/40 shadow-[0_0_35px_rgba(22,119,255,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            MULTIMODAL FINANCIAL DOCUMENT EXTRACTION & RAG
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            Document Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            Institutional ingestion for PDF, XLSX, CSV, DOCX and financial images with OCR. Independent table extraction and vector search.
          </p>
        </div>

        <label className="px-5 py-3 rounded-2xl bg-gradient-to-r from-aurix-primary to-aurix-cyan text-[#080D18] font-bold text-xs font-mono flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,217,255,0.3)] hover:scale-105 transition-all shrink-0">
          <Upload className="w-4 h-4" />
          UPLOAD FINANCIAL DOCUMENT
          <input
            type="file"
            className="hidden"
            accept=".pdf,.xlsx,.csv,.docx,.txt,.png,.jpg"
            onChange={handleFileUpload}
          />
        </label>
      </div>

      {/* Grid: Document List & Selected Document Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Document Registry */}
        <div className="lg:col-span-1 glass-panel p-4 rounded-2xl border border-aurix-border space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-aurix-white uppercase tracking-wider">
              Uploaded Documents ({docs.length})
            </h3>
            <span className="text-[10px] text-aurix-cyan font-mono">pgvector Ready</span>
          </div>

          <div className="space-y-2">
            {docs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedDoc?.id === doc.id
                    ? 'bg-aurix-card border-aurix-cyan text-aurix-white shadow-[0_0_15px_rgba(0,217,255,0.15)]'
                    : 'bg-aurix-card/50 border-aurix-border/40 text-aurix-muted hover:text-aurix-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold truncate flex-1 font-sans">{doc.name}</div>
                  <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded uppercase ${
                    doc.status === 'indexed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {doc.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-aurix-muted font-mono mt-2">
                  <span>{(doc.size / 1024).toFixed(0)} KB</span>
                  <span>{doc.uploadedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Selected Document Analysis View */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between">
          {selectedDoc ? (
            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center justify-between border-b border-aurix-border/40 pb-3">
                <div>
                  <h4 className="text-base font-bold text-aurix-white">{selectedDoc.name}</h4>
                  <span className="text-[11px] font-mono text-aurix-cyan">
                    Category: {selectedDoc.category} • {selectedDoc.tokenCount?.toLocaleString()} Vector Tokens
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(selectedDoc.id)}
                  className="p-2 text-aurix-muted hover:text-rose-400 transition-colors"
                  title="Remove document"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <span className="font-mono text-xs text-aurix-sakura uppercase tracking-wider font-semibold block mb-1">
                  Extracted Structural Summary:
                </span>
                <p className="text-aurix-muted leading-relaxed bg-aurix-card/60 p-3 rounded-xl border border-aurix-border/30">
                  {selectedDoc.extractedSummary}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-aurix-primary/10 border border-aurix-primary/30 flex items-center gap-2 text-aurix-white text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Indexed in RAG vector database. You can ask queries about this document in the central chat.</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-48 text-aurix-muted text-xs">
              Select or upload a document to inspect extracted intelligence.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
