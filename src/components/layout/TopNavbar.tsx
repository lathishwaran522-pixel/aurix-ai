import React, { useState } from 'react';
import {
  Menu,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  User,
  Bell,
  Cpu,
  Layers,
  ShieldCheck,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { AIMode, UserProfile } from '../../types';

interface TopNavbarProps {
  currentMode: AIMode;
  onChangeMode: (mode: AIMode) => void;
  user: UserProfile;
  onOpenVoice: () => void;
  onToggleMobileMenu: () => void;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onLogout?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentMode,
  onChangeMode,
  user,
  onOpenVoice,
  onToggleMobileMenu,
  selectedModel,
  onSelectModel,
  onLogout,
}) => {
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const models = [
    { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet (Deep Reasoning)', provider: 'Anthropic' },
    { id: 'aurix-lora-aurix-companion-finance-v2', name: 'AURIX Companion & Finance LoRA v2 (Trained)', provider: 'AURIX Lab' },
    { id: 'aurix-lora-finance-starter', name: 'AURIX LoRA Finance Model (Starter Pack)', provider: 'AURIX Lab' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (Ultra Fast)', provider: 'Google' },
    { id: 'gpt-4o', name: 'GPT-4o Omnimodal', provider: 'OpenAI' },
    { id: 'vllm-local', name: 'vLLM Local Offline Inference Engine', provider: 'Local Compute' },
  ];

  return (
    <header className="h-16 px-4 sm:px-6 bg-[#0A101D]/80 backdrop-blur-md border-b border-aurix-border/40 flex items-center justify-between z-20 shrink-0">
      {/* Left side: Hamburger (mobile) & Mode Switcher */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-lg text-aurix-muted hover:text-aurix-white hover:bg-aurix-card/60 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Operating Mode Selector Tabs */}
        <div className="hidden sm:flex items-center p-1 rounded-xl bg-aurix-card/80 border border-aurix-border/50 text-xs font-mono">
          <button
            onClick={() => onChangeMode('student')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              currentMode === 'student'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(52,211,153,0.2)] font-semibold'
                : 'text-aurix-muted hover:text-aurix-white'
            }`}
          >
            STUDENT
          </button>
          <button
            onClick={() => onChangeMode('professional')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              currentMode === 'professional'
                ? 'bg-aurix-cyan/20 text-aurix-cyan border border-aurix-cyan/40 shadow-[0_0_10px_rgba(0,217,255,0.2)] font-semibold'
                : 'text-aurix-muted hover:text-aurix-white'
            }`}
          >
            PROFESSIONAL
          </button>
          {user.role === 'owner' && (
            <button
              onClick={() => onChangeMode('jarvis')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                currentMode === 'jarvis'
                  ? 'bg-aurix-sakura/20 text-aurix-sakura border border-aurix-sakura/40 shadow-[0_0_10px_rgba(255,183,201,0.2)] font-semibold'
                  : 'text-aurix-muted hover:text-aurix-white'
              }`}
            >
              JARVIS (OWNER)
            </button>
          )}
        </div>
      </div>

      {/* Right side: Model Selector, Voice Trigger, Audio, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-aurix-card/80 hover:bg-aurix-card border border-aurix-border/60 hover:border-aurix-cyan/50 text-xs font-mono text-aurix-white transition-all"
          >
            <Cpu className="w-3.5 h-3.5 text-aurix-cyan" />
            <span className="hidden lg:inline-block max-w-[140px] truncate">
              {models.find((m) => m.id === selectedModel)?.name.split(' (')[0] || selectedModel}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-aurix-muted" />
          </button>

          {modelDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0D1527] border border-aurix-border/70 shadow-2xl p-2 z-50 text-xs font-mono">
              <div className="px-3 py-1.5 text-[10px] text-aurix-muted uppercase tracking-wider border-b border-aurix-border/40 mb-1">
                Select Active AI Provider
              </div>
              {models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    onSelectModel(m.id);
                    setModelDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl flex flex-col transition-colors ${
                    selectedModel === m.id
                      ? 'bg-aurix-cyan/15 text-aurix-cyan border border-aurix-cyan/30'
                      : 'hover:bg-aurix-card text-aurix-muted hover:text-aurix-white'
                  }`}
                >
                  <span className="font-semibold text-aurix-white">{m.name}</span>
                  <span className="text-[10px] text-aurix-darkMuted">{m.provider}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Voice Trigger Button */}
        <button
          onClick={onOpenVoice}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-aurix-primary/20 via-aurix-cyan/20 to-aurix-sakura/20 hover:from-aurix-primary/30 hover:to-aurix-cyan/30 border border-aurix-cyan/40 text-aurix-cyan text-xs font-mono transition-all shadow-[0_0_15px_rgba(0,217,255,0.2)]"
          title="Open Voice Assistant (AURIX JARVIS)"
        >
          <Mic className="w-3.5 h-3.5 animate-pulse text-aurix-cyan" />
          <span className="hidden sm:inline font-medium">VOICE</span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-xl bg-aurix-card/60 hover:bg-aurix-card text-aurix-muted hover:text-aurix-white border border-aurix-border/40 transition-colors"
          title={soundEnabled ? "Mute audio cues" : "Unmute audio cues"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-aurix-cyan" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* User Profile Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-aurix-border/40">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-aurix-primary to-aurix-sakura p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-[#080D18] rounded-full flex items-center justify-center text-xs font-bold text-aurix-white">
              {user.name.charAt(0)}
            </div>
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-semibold text-aurix-white leading-tight">{user.name}</span>
            <span className="text-[10px] font-mono text-aurix-cyan uppercase tracking-wider">{user.role}</span>
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              className="ml-1 p-1.5 rounded-lg text-aurix-muted hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
