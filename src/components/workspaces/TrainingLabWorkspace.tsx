import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Database,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Upload,
  FileCode,
  Sliders,
  Activity,
  ShieldCheck,
  Check
} from 'lucide-react';
import { ModelRegistryItem, DatasetItem, TrainingJob } from '../../types';

export const TrainingLabWorkspace: React.FC = () => {
  const [tab, setTab] = useState<'models' | 'datasets' | 'finetuning' | 'eval'>('finetuning');

  // Model Registry State
  const [models, setModels] = useState<ModelRegistryItem[]>([
    {
      id: 'aurix-lora-v2',
      name: 'AURIX Financial Specialist LoRA v2.4',
      provider: 'huggingface',
      version: '2.4.1',
      type: 'fine-tuned',
      parameterSize: '8B QLoRA 4-bit',
      status: 'active',
      evaluationScore: 96.4,
      accuracyRate: 98.8,
      hallucinationRate: 0.4,
      lastUpdated: '2026-11-21'
    },
    {
      id: 'aurix-lora-v1',
      name: 'AURIX Commerce Core v1.9',
      provider: 'local',
      version: '1.9.0',
      type: 'fine-tuned',
      parameterSize: '7B LoRA',
      status: 'standby',
      evaluationScore: 91.2,
      accuracyRate: 93.5,
      hallucinationRate: 1.8,
      lastUpdated: '2026-10-15'
    }
  ]);

  // Dataset State
  const [datasets, setDatasets] = useState<DatasetItem[]>([
    {
      id: 'ds-cbse-acct-2026',
      name: 'CBSE Class 11-12 Double-Entry Accounting Q&A',
      subject: 'accountancy',
      sampleCount: 14500,
      fileFormat: 'jsonl',
      status: 'approved',
      uploadedAt: '2026-11-18'
    },
    {
      id: 'ds-macro-in-aggregates',
      name: 'Macroeconomics National Income Solved Numericals',
      subject: 'economics',
      sampleCount: 8200,
      fileFormat: 'jsonl',
      status: 'approved',
      uploadedAt: '2026-11-19'
    },
    {
      id: 'ds-corp-ratios-valuation',
      name: 'Corporate Valuation & Institutional Ratios Corpus',
      subject: 'finance',
      sampleCount: 12000,
      fileFormat: 'csv',
      status: 'approved',
      uploadedAt: '2026-11-20'
    }
  ]);

  // Fine-tuning Job State
  const [job, setJob] = useState<TrainingJob>({
    id: 'job-aurix-9821',
    jobName: 'LoRA-Accountancy-CBSE-FineTune',
    baseModel: 'meta-llama/Llama-3.1-8B-Instruct',
    datasetId: 'ds-cbse-acct-2026',
    status: 'idle',
    epochs: 3,
    currentEpoch: 1,
    batchSize: 4,
    learningRate: 0.0002,
    loss: 0.384,
    progressPct: 0,
    startedAt: 'Ready',
    logs: [
      '[System] PEFT / QLoRA 4-bit quantization initialized with bitsandbytes.',
      '[Hardware] GPU 0: NVIDIA A100-SXM4-80GB (VRAM free: 74.2 GB).',
      '[Dataset] Tokenized 14,500 samples with sequence length 2048.',
      '[Validation] Train / Validation split (90/10) prepared.'
    ]
  });

  const [isTraining, setIsTraining] = useState(false);

  const handleStartTraining = () => {
    setIsTraining(true);
    setJob((prev) => ({
      ...prev,
      status: 'running',
      progressPct: 5,
      startedAt: new Date().toLocaleTimeString(),
      logs: [...prev.logs, '[Job] LoRA rank r=16, alpha=32, target modules=[q_proj, v_proj, k_proj, o_proj]. Training started.']
    }));

    let progress = 5;
    const interval = setInterval(() => {
      progress += 15;
      if (progress >= 100) {
        clearInterval(interval);
        setIsTraining(false);
        setJob((prev) => ({
          ...prev,
          status: 'completed',
          progressPct: 100,
          currentEpoch: 3,
          loss: 0.142,
          evaluationScore: 97.2,
          finishedAt: new Date().toLocaleTimeString(),
          logs: [
            ...prev.logs,
            '[Epoch 3/3] Training finished with average loss: 0.142.',
            '[Evaluation] Double-entry accounting verification test: 99.2% accuracy.',
            '[Artifact] LoRA checkpoint saved to secure model storage.'
          ]
        }));
      } else {
        setJob((prev) => ({
          ...prev,
          progressPct: progress,
          loss: Math.max(0.14, prev.loss - 0.04),
          logs: [...prev.logs, `[Training Step] Batch loss: ${(0.38 - progress * 0.002).toFixed(4)}`]
        }));
      }
    }, 1000);
  };

  const handleDeployModel = () => {
    alert("Candidate Model passed configured evaluation thresholds (97.2 > 95.0%). Administrator approval granted. Deploying to production inference server.");
    setModels([
      {
        id: 'aurix-lora-v3-cand',
        name: 'AURIX Financial Specialist LoRA v3.0 Candidate',
        provider: 'huggingface',
        version: '3.0.0',
        type: 'fine-tuned',
        parameterSize: '8B QLoRA',
        status: 'active',
        evaluationScore: 97.2,
        accuracyRate: 99.2,
        hallucinationRate: 0.2,
        lastUpdated: new Date().toISOString().split('T')[0]
      },
      ...models.map((m) => ({ ...m, status: 'standby' as const }))
    ]);
  };

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-cyan/40 shadow-[0_0_35px_rgba(0,217,255,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
            <Cpu className="w-4 h-4" />
            INDEPENDENT MODEL FINE-TUNING & ADAPTATION INFRASTRUCTURE
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            AI Training & Model Lab
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            PyTorch, Hugging Face Transformers, PEFT & QLoRA fine-tuning pipelines. Discrete datasets, hardware validation, automated accounting benchmarks, and controlled deployment gates.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono px-3.5 py-2 rounded-2xl bg-aurix-card border border-aurix-border text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          Controlled Rollout Gate: Enforced
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-aurix-border/40 gap-2 sm:gap-6 text-xs sm:text-sm font-mono pb-1 overflow-x-auto">
        <button
          onClick={() => setTab('finetuning')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'finetuning' ? 'border-aurix-cyan text-aurix-cyan' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          LoRA Fine-Tuning Runner
        </button>
        <button
          onClick={() => setTab('models')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'models' ? 'border-aurix-sakura text-aurix-sakura' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Model Registry ({models.length})
        </button>
        <button
          onClick={() => setTab('datasets')}
          className={`py-2 px-3 border-b-2 font-medium transition-colors ${
            tab === 'datasets' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-aurix-muted hover:text-aurix-white'
          }`}
        >
          Dataset Management ({datasets.length})
        </button>
      </div>

      {tab === 'finetuning' && (
        <div className="space-y-6">
          {/* Fine Tuning Configuration Form */}
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sliders className="w-4 h-4" />
              QLoRA Hyperparameters & Architecture
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <label className="text-aurix-muted block mb-1">Base Pretrained Model</label>
                <select className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white focus:outline-none">
                  <option>Llama-3.1-8B-Instruct</option>
                  <option>Mistral-7B-Instruct-v0.3</option>
                  <option>Qwen2.5-7B-Finance</option>
                </select>
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Approved Dataset</label>
                <select className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-cyan focus:outline-none">
                  {datasets.map((d) => (
                    <option key={d.id} value={d.id}>{d.name} ({d.sampleCount} rows)</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Training Epochs</label>
                <input
                  type="number"
                  value={job.epochs}
                  disabled={isTraining}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
              <div>
                <label className="text-aurix-muted block mb-1">Learning Rate</label>
                <input
                  type="text"
                  value={job.learningRate}
                  disabled={isTraining}
                  className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-aurix-border/40 pt-4">
              <div className="text-[11px] font-mono text-aurix-muted flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Dedicated GPU Compute Environment Ready (NVIDIA A100)
              </div>
              <button
                onClick={handleStartTraining}
                disabled={isTraining}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold flex items-center gap-2 transition-all ${
                  isTraining
                    ? 'bg-aurix-card text-aurix-muted cursor-not-allowed'
                    : 'bg-gradient-to-r from-aurix-primary to-aurix-cyan text-[#080D18] hover:shadow-[0_0_20px_rgba(0,217,255,0.4)]'
                }`}
              >
                <Play className="w-4 h-4 fill-current" />
                {isTraining ? 'TRAINING IN PROGRESS...' : 'EXECUTE TRAINING JOB'}
              </button>
            </div>
          </div>

          {/* Progress & Live Logs */}
          <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-aurix-cyan" />
                <span className="text-aurix-white font-bold">{job.jobName}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-aurix-card border border-aurix-border text-aurix-muted uppercase">
                  Status: {job.status}
                </span>
              </div>
              <span className="text-aurix-cyan font-bold">{job.progressPct}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-aurix-border/40">
              <div
                className="h-full bg-gradient-to-r from-aurix-primary via-aurix-cyan to-aurix-sakura transition-all duration-300"
                style={{ width: `${job.progressPct}%` }}
              />
            </div>

            {/* Terminal Logs Output */}
            <div className="bg-[#050912] p-4 rounded-xl border border-aurix-border/60 font-mono text-[11px] text-aurix-muted h-48 overflow-y-auto space-y-1">
              {job.logs.map((line, idx) => (
                <div key={idx} className={line.includes('accuracy') || line.includes('finished') ? 'text-emerald-400 font-semibold' : ''}>
                  {line}
                </div>
              ))}
            </div>

            {/* Deployment Action Bar when finished */}
            {job.status === 'completed' && (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
                <div>
                  <span className="text-emerald-400 font-bold block mb-0.5">Evaluation Benchmark Passed: 97.2%</span>
                  <span className="text-aurix-muted text-[11px]">Ready for controlled rollout to production inference.</span>
                </div>
                <button
                  onClick={handleDeployModel}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-[#080D18] font-bold tracking-wider hover:bg-emerald-400 transition-colors shrink-0"
                >
                  APPROVE & DEPLOY TO PRODUCTION
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'models' && (
        <div className="glass-panel p-5 rounded-2xl border border-aurix-border overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse font-mono">
            <thead>
              <tr className="bg-aurix-card/80 text-aurix-cyan border-b border-aurix-border">
                <th className="py-2.5 px-3">Model Name</th>
                <th className="py-2.5 px-3">Provider</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Accuracy</th>
                <th className="py-2.5 px-3">Hallucination</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-aurix-border/30">
              {models.map((m) => (
                <tr key={m.id} className="hover:bg-aurix-card/40 transition-colors">
                  <td className="py-3 px-3 text-aurix-white font-bold">{m.name}</td>
                  <td className="py-3 px-3 text-aurix-muted uppercase">{m.provider}</td>
                  <td className="py-3 px-3 text-aurix-cyan">{m.parameterSize}</td>
                  <td className="py-3 px-3 text-emerald-300 font-bold">{m.accuracyRate}%</td>
                  <td className="py-3 px-3 text-aurix-sakura">{m.hallucinationRate}%</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      m.status === 'active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-aurix-card text-aurix-muted'
                    }`}>
                      {m.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {m.status !== 'active' && (
                      <button
                        onClick={() => alert(`Rolled back/switched active production model to ${m.name}`)}
                        className="px-2.5 py-1 rounded bg-aurix-card hover:bg-aurix-cyan/20 border border-aurix-border text-aurix-cyan text-[11px]"
                      >
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'datasets' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl glass-panel border border-aurix-border flex items-center justify-between">
            <div className="text-xs font-mono text-aurix-muted">
              Supported Formats: <span className="text-aurix-cyan">JSONL, JSON, CSV</span> • Automatically cleaned and deduplicated
            </div>
            <label className="px-4 py-2 rounded-xl bg-aurix-cyan/15 hover:bg-aurix-cyan/25 border border-aurix-cyan/40 text-aurix-cyan text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              Upload New Dataset
              <input type="file" className="hidden" accept=".jsonl,.json,.csv" onChange={() => alert("Dataset uploaded to staging. Deduplication and validation checks in progress.")} />
            </label>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-aurix-border overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse font-mono">
              <thead>
                <tr className="bg-aurix-card/80 text-aurix-cyan border-b border-aurix-border">
                  <th className="py-2.5 px-3">Dataset Name</th>
                  <th className="py-2.5 px-3">Subject</th>
                  <th className="py-2.5 px-3">Sample Count</th>
                  <th className="py-2.5 px-3">Format</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aurix-border/30">
                {datasets.map((d) => (
                  <tr key={d.id} className="hover:bg-aurix-card/40 transition-colors">
                    <td className="py-3 px-3 text-aurix-white font-bold">{d.name}</td>
                    <td className="py-3 px-3 text-aurix-muted capitalize">{d.subject}</td>
                    <td className="py-3 px-3 text-emerald-300 font-bold">{d.sampleCount.toLocaleString()}</td>
                    <td className="py-3 px-3 uppercase text-aurix-cyan">{d.fileFormat}</td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px]">
                        APPROVED
                      </span>
                    </td>
                    <td className="py-3 px-3 text-aurix-muted">{d.uploadedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
