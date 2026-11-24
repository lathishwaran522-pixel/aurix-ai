import React, { useState, useEffect } from 'react';
import { Settings, Sparkles, Volume2, Key, RotateCcw, Check, Shield } from 'lucide-react';
import { UserProfile } from '../../types';

interface SettingsWorkspaceProps {
  user: UserProfile;
  onUpdatePreferences: (prefs: Partial<UserProfile['preferences']>) => void;
  onReplayIntro: () => void;
}

export const SettingsWorkspace: React.FC<SettingsWorkspaceProps> = ({
  user,
  onUpdatePreferences,
  onReplayIntro,
}) => {
  const [geminiKey, setGeminiKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setGeminiKey(localStorage.getItem('gemini_api_key') || '');
    setAnthropicKey(localStorage.getItem('anthropic_api_key') || '');
    setOpenaiKey(localStorage.getItem('openai_api_key') || '');
  }, []);

  const handleSaveKeys = () => {
    localStorage.setItem('gemini_api_key', geminiKey.trim());
    localStorage.setItem('anthropic_api_key', anthropicKey.trim());
    localStorage.setItem('openai_api_key', openaiKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-aurix-border shadow-xl">
        <div className="flex items-center gap-2 text-aurix-cyan text-xs font-mono tracking-wider mb-2">
          <Settings className="w-4 h-4" />
          SYSTEM CONFIGURATION & PREFERENCES
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mb-2">
          AURIX Preferences & Engine Settings
        </h2>
        <p className="text-xs sm:text-sm text-aurix-muted">
          Adjust the Japanese midnight visual density, particle performance, audio feedback, voice synthesis, and secure Claude / Gemini API credentials.
        </p>
      </div>

      {/* Visual & Japanese Environment Settings */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
        <h3 className="text-sm font-mono font-bold text-aurix-sakura uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Japanese Midnight Environment & Visuals
        </h3>

        <div className="space-y-4 text-xs font-mono">
          {/* Particle Quality */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <div>
              <span className="text-aurix-white font-semibold block mb-0.5">Cherry Blossom Particle Density</span>
              <span className="text-aurix-muted text-[11px]">Adjusts realistic falling petal count & physics simulation</span>
            </div>
            <div className="flex gap-2">
              {(['low', 'standard', 'high'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => onUpdatePreferences({ animationQuality: q })}
                  className={`px-3 py-1.5 rounded-lg uppercase transition-all ${
                    user.preferences.animationQuality === q
                      ? 'bg-aurix-sakura/20 text-aurix-sakura border border-aurix-sakura/50 font-bold'
                      : 'bg-aurix-bg text-aurix-muted border border-aurix-border'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Reduced Motion Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <div>
              <span className="text-aurix-white font-semibold block mb-0.5">Reduced Motion Accessibility</span>
              <span className="text-aurix-muted text-[11px]">Disables canvas particles and smooths transitions</span>
            </div>
            <button
              onClick={() => onUpdatePreferences({ reducedMotion: !user.preferences.reducedMotion })}
              className={`px-4 py-1.5 rounded-lg border font-bold ${
                user.preferences.reducedMotion
                  ? 'bg-aurix-cyan/20 border-aurix-cyan text-aurix-cyan'
                  : 'bg-aurix-bg border-aurix-border text-aurix-muted'
              }`}
            >
              {user.preferences.reducedMotion ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          {/* Replay Cinematic Intro */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <div>
              <span className="text-aurix-white font-semibold block mb-0.5">Cinematic Prologue Experience</span>
              <span className="text-aurix-muted text-[11px]">Replay the 6-scene moonlit prologue and AI core ignition sequence</span>
            </div>
            <button
              onClick={onReplayIntro}
              className="px-4 py-2 rounded-xl bg-aurix-primary/20 hover:bg-aurix-primary/30 border border-aurix-primary/50 text-aurix-white font-bold flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-aurix-cyan" />
              Replay Intro
            </button>
          </div>
        </div>
      </div>

      {/* Voice & Sound Settings */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
        <h3 className="text-sm font-mono font-bold text-aurix-cyan uppercase tracking-wider flex items-center gap-2">
          <Volume2 className="w-4 h-4" />
          Voice Interaction & Audio
        </h3>

        <div className="space-y-3 text-xs font-mono">
          <div className="flex items-center justify-between p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/30">
            <div>
              <span className="text-aurix-white font-semibold block mb-0.5">Wake-word Detection ("AURIX")</span>
              <span className="text-aurix-muted text-[11px]">Activates voice listening hands-free when wake-word is heard</span>
            </div>
            <button
              onClick={() => onUpdatePreferences({ wakeWord: !user.preferences.wakeWord })}
              className={`px-4 py-1.5 rounded-lg border font-bold ${
                user.preferences.wakeWord
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                  : 'bg-aurix-bg border-aurix-border text-aurix-muted'
              }`}
            >
              {user.preferences.wakeWord ? 'ACTIVE' : 'INACTIVE'}
            </button>
          </div>
        </div>
      </div>

      {/* External AI Credentials Integration */}
      <div className="glass-panel p-5 rounded-2xl border border-aurix-border space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono font-bold text-aurix-white uppercase tracking-wider flex items-center gap-2">
            <Key className="w-4 h-4 text-aurix-cyan" />
            AI Provider Credentials (BYOK)
          </h3>
          <span className="text-[10px] text-aurix-cyan font-mono">Claude API Enabled</span>
        </div>

        <div className="space-y-3 text-xs font-mono">
          <div>
            <label className="text-aurix-white font-semibold block mb-1">
              Anthropic Claude API Key (ANTHROPIC_API_KEY)
            </label>
            <input
              type="password"
              placeholder="sk-ant-api03-..."
              value={anthropicKey}
              onChange={(e) => setAnthropicKey(e.target.value)}
              className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-cyan focus:outline-none focus:border-aurix-cyan"
            />
            <span className="text-[10px] text-aurix-muted mt-1 block">
              Directly activates Claude 3.5 Sonnet / Haiku intelligence across all workspaces.
            </span>
          </div>

          <div>
            <label className="text-aurix-muted block mb-1">Google Gemini API Key (GEMINI_API_KEY)</label>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white focus:outline-none focus:border-aurix-cyan"
            />
          </div>

          <div>
            <label className="text-aurix-muted block mb-1">OpenAI API Key (OPENAI_API_KEY)</label>
            <input
              type="password"
              placeholder="sk-..."
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
              className="w-full bg-aurix-bg/80 p-2.5 rounded-xl border border-aurix-border text-aurix-white focus:outline-none focus:border-aurix-cyan"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleSaveKeys}
              className="px-5 py-2.5 rounded-xl bg-aurix-cyan text-[#080D18] font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              {saved ? <Check className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
              {saved ? 'CLAUDE CREDENTIALS SAVED & ACTIVE' : 'SAVE CREDENTIALS'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
