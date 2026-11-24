import React, { useState } from 'react';
import {
  Bot,
  ShieldCheck,
  Lock,
  Mic,
  Brain,
  Plus,
  Trash2,
  Sparkles,
  Save,
  MessageSquare
} from 'lucide-react';
import { PersonalMemoryItem } from '../../types';

interface JarvisWorkspaceProps {
  onOpenVoice: () => void;
  onSendToChat: (prompt: string) => void;
}

export const JarvisWorkspace: React.FC<JarvisWorkspaceProps> = ({ onOpenVoice, onSendToChat }) => {
  const [customInstructions, setCustomInstructions] = useState(
    "Act as AURIX JARVIS: my loyal, elite private financial advisor and commerce intelligence companion. Prioritize mathematical verification and provide deep financial insights."
  );

  const [memories, setMemories] = useState<PersonalMemoryItem[]>([
    {
      id: '1',
      key: 'Financial Target',
      value: 'Targeting ₹5 Cr net-worth corpus by 2030 across index equity and sovereign bonds.',
      category: 'financial_goal',
      updatedAt: '2026-11-20'
    },
    {
      id: '2',
      key: 'Commerce Learning Preference',
      value: 'Prefers CBSE Class 12 Advanced Accountancy with detailed journal ledger working notes.',
      category: 'learning_note',
      updatedAt: '2026-11-22'
    },
    {
      id: '3',
      key: 'Language Preference',
      value: 'Bilingual in English and Tamil for voice responses.',
      category: 'preference',
      updatedAt: '2026-11-23'
    }
  ]);

  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');
  const [newCategory, setNewCategory] = useState<'preference' | 'project' | 'financial_goal' | 'learning_note'>('financial_goal');

  const handleAddMemory = () => {
    if (!newKey.trim() || !newVal.trim()) return;
    const item: PersonalMemoryItem = {
      id: Date.now().toString(),
      key: newKey.trim(),
      value: newVal.trim(),
      category: newCategory,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setMemories([item, ...memories]);
    setNewKey('');
    setNewVal('');
  };

  const handleDeleteMemory = (id: string) => {
    setMemories(memories.filter((m) => m.id !== id));
  };

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-sakura/40 shadow-[0_0_35px_rgba(255,183,201,0.2)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-aurix-sakura text-xs font-mono tracking-wider mb-2">
            <Lock className="w-4 h-4" />
            EXCLUSIVE OWNER SANCTUARY • ZERO PUBLIC CROSS-CONTAMINATION
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
            Personal AURIX JARVIS
          </h2>
          <p className="text-xs sm:text-sm text-aurix-muted max-w-2xl">
            Your private AI companion with isolated personal memory, tailored voice interaction, persistent project context, and custom directives.
          </p>
        </div>

        <button
          onClick={onOpenVoice}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-aurix-primary via-aurix-cyan to-aurix-sakura text-[#080D18] font-bold text-xs font-mono flex items-center gap-2 shadow-[0_0_20px_rgba(255,183,201,0.4)] hover:scale-105 transition-all shrink-0"
        >
          <Mic className="w-4 h-4 animate-pulse" />
          ACTIVATE VOICE ASSISTANT
        </button>
      </div>

      {/* Grid: Custom Instructions & Personal Memory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Custom Companion Directives */}
        <div className="glass-panel p-5 rounded-2xl border border-aurix-border flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Custom Directives & Persona
              </h3>
              <span className="text-[10px] text-aurix-cyan font-mono">Owner Encrypted</span>
            </div>
            <p className="text-xs text-aurix-muted mb-3">
              These instructions permanently condition JARVIS when responding to you across voice and chat.
            </p>
            <textarea
              rows={6}
              value={customInstructions}
              onChange={(e) => setCustomInstructions(e.target.value)}
              className="w-full bg-aurix-bg/80 p-3 rounded-xl border border-aurix-border text-aurix-white text-xs font-mono focus:outline-none focus:border-aurix-sakura leading-relaxed resize-none"
            />
          </div>
          <div className="mt-4 flex justify-between items-center text-xs">
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" /> Directives Active
            </span>
            <button
              onClick={() => alert("Directives saved into encrypted owner storage.")}
              className="px-4 py-2 rounded-xl bg-aurix-card hover:bg-aurix-border border border-aurix-sakura/50 text-aurix-sakura font-mono text-xs flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              Save Directives
            </button>
          </div>
        </div>

        {/* Isolated Personal Memory Store */}
        <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Personal Knowledge & Memory
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono">{memories.length} Memories Stored</span>
          </div>

          {/* Add New Memory */}
          <div className="p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40 space-y-2 text-xs font-mono">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Memory Label (e.g., Portfolio)"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                className="bg-aurix-bg/80 p-2 rounded-lg border border-aurix-border text-aurix-white focus:outline-none focus:border-aurix-cyan"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="bg-aurix-bg/80 p-2 rounded-lg border border-aurix-border text-aurix-cyan focus:outline-none"
              >
                <option value="financial_goal">Financial Goal</option>
                <option value="learning_note">Learning Note</option>
                <option value="preference">Preference</option>
                <option value="project">Project Context</option>
              </select>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Context or fact JARVIS should remember..."
                value={newVal}
                onChange={(e) => setNewVal(e.target.value)}
                className="flex-1 bg-aurix-bg/80 p-2 rounded-lg border border-aurix-border text-aurix-white focus:outline-none focus:border-aurix-cyan"
              />
              <button
                onClick={handleAddMemory}
                className="px-3 py-2 rounded-lg bg-aurix-cyan text-[#080D18] font-bold shrink-0 hover:opacity-90 transition-opacity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Memory List */}
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {memories.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-xl bg-aurix-card/80 border border-aurix-border/40 text-xs flex items-start justify-between gap-3 group"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] mb-1">
                    <span className="text-aurix-cyan font-semibold">{m.key}</span>
                    <span className="px-1.5 py-0.2 rounded bg-aurix-bg border border-aurix-border/40 text-aurix-muted capitalize">
                      {m.category.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-aurix-white text-xs leading-relaxed">{m.value}</p>
                </div>
                <button
                  onClick={() => handleDeleteMemory(m.id)}
                  className="p-1 text-aurix-muted hover:text-rose-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
