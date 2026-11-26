import React, { useState } from 'react';
import { Lock, Mail, User, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { AuthService, AuthSession } from '../../services/authService';

interface LoginPageProps {
  onAuthenticated: (session: AuthSession) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const session =
        mode === 'login'
          ? await AuthService.login(email, password)
          : await AuthService.register(name, email, password);
      onAuthenticated(session);
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-30 w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-3xl bg-[#0D1527]/90 backdrop-blur-2xl border border-aurix-border/70 shadow-[0_0_60px_rgba(0,217,255,0.12)] p-7 sm:p-9">
        {/* Emblem & Brand Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-aurix-primary/30 via-aurix-cyan/20 to-aurix-sakura/30 border border-aurix-cyan/40 flex items-center justify-center mb-4 shadow-[0_0_25px_rgba(0,217,255,0.25)]">
            <Sparkles className="w-8 h-8 text-aurix-cyan" />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0D1527]" />
          </div>
          <h1 className="text-2xl font-bold tracking-[0.2em] text-aurix-white">AURIX</h1>
          <p className="text-[11px] font-mono tracking-[0.25em] text-aurix-cyan mt-1">
            FINANCE &amp; SCIENTIFIC INTELLIGENCE
          </p>
          <p className="text-xs text-aurix-muted mt-2">
            {mode === 'login'
              ? 'Sign in to access AURIX JARVIS & Financial Intelligence'
              : 'Create your AURIX Finance AI account'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#080D18]/80 border border-aurix-border/50 mb-6 text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-lg transition-all ${
              mode === 'login'
                ? 'bg-aurix-primary/25 text-aurix-cyan border border-aurix-cyan/40 font-semibold'
                : 'text-aurix-muted hover:text-aurix-white'
            }`}
          >
            SIGN IN
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2 rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-aurix-sakura/20 text-aurix-sakura border border-aurix-sakura/40 font-semibold'
                : 'text-aurix-muted hover:text-aurix-white'
            }`}
          >
            REGISTER
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-[11px] font-mono text-aurix-muted uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-aurix-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080D18]/90 border border-aurix-border/60 focus:border-aurix-cyan focus:outline-none text-sm text-aurix-white placeholder:text-aurix-darkMuted transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-mono text-aurix-muted uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-aurix-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080D18]/90 border border-aurix-border/60 focus:border-aurix-cyan focus:outline-none text-sm text-aurix-white placeholder:text-aurix-darkMuted transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-aurix-muted uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-aurix-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#080D18]/90 border border-aurix-border/60 focus:border-aurix-cyan focus:outline-none text-sm text-aurix-white placeholder:text-aurix-darkMuted transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-aurix-muted hover:text-aurix-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-aurix-primary to-aurix-cyan hover:opacity-95 disabled:opacity-60 text-[#080D18] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(0,217,255,0.3)]"
          >
            <span>{loading ? 'Authenticating...' : mode === 'login' ? 'Enter AURIX OS' : 'Create Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-aurix-border/40 flex items-center justify-center gap-2 text-[11px] font-mono text-aurix-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>PBKDF2-SHA256 &amp; JWT Protected Session</span>
        </div>
      </div>
    </div>
  );
};
