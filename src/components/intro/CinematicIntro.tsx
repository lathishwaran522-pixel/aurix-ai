import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [scene, setScene] = useState<number>(1);
  const [initStep, setInitStep] = useState<number>(0);

  const initMessages = [
    'INITIALISING AURIX CORE...',
    'CONNECTING INTELLIGENCE ENGINE...',
    'LOADING FINANCIAL KNOWLEDGE...',
    'INITIALISING SPECIALIST AGENTS...',
    'VERIFYING CALCULATION ACCURACY...',
    'SYSTEM READY.'
  ];

  useEffect(() => {
    // Scene progression timer
    const t1 = setTimeout(() => setScene(2), 2400); // Environment reveal
    const t2 = setTimeout(() => setScene(3), 4800); // AI Core activation
    const t3 = setTimeout(() => setScene(4), 7200); // AURIX Logo reveal
    const t4 = setTimeout(() => setScene(5), 9800); // System initialisation sequence

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  useEffect(() => {
    if (scene === 5) {
      const interval = setInterval(() => {
        setInitStep((prev) => {
          if (prev < initMessages.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            setTimeout(() => {
              setScene(6);
              setTimeout(onComplete, 900);
            }, 800);
            return prev;
          }
        });
      }, 550);
      return () => clearInterval(interval);
    }
  }, [scene, onComplete, initMessages.length]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D18] overflow-hidden select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Skip Button */}
        <button
          onClick={onComplete}
          className="absolute top-6 right-6 z-50 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium tracking-wider text-aurix-muted hover:text-aurix-white bg-aurix-card/60 hover:bg-aurix-card border border-aurix-primary/20 hover:border-aurix-cyan/50 backdrop-blur-md transition-all duration-200"
        >
          SKIP PROLOGUE
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {/* SCENE 1 & 2: THE MOON & ENVIRONMENT */}
        {(scene === 1 || scene === 2) && (
          <motion.div
            key="scene-1-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
            className="relative flex flex-col items-center justify-center text-center p-6"
          >
            {/* Luminous rising moon */}
            <motion.div
              initial={{ y: 80, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-gradient-to-b from-[#FFFDF0] via-[#EAF2FF] to-[#94A3B8] shadow-[0_0_80px_rgba(234,242,255,0.45)] mb-8 relative flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-xs uppercase tracking-[0.4em] text-aurix-sakura font-medium"
            >
              The Moonlit Sanctuary of Intelligence
            </motion.p>
          </motion.div>
        )}

        {/* SCENE 3: AI CORE ACTIVATION */}
        {scene === 3 && (
          <motion.div
            key="scene-3"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center justify-center"
          >
            {/* Concentric rotating AI rings */}
            <div className="relative w-52 h-52 flex items-center justify-center">
              {/* Outer Cyan Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-aurix-cyan/40 shadow-[0_0_30px_rgba(0,217,255,0.25)]"
              />
              {/* Middle Primary Blue Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-aurix-primary/60 border-t-transparent"
              />
              {/* Inner Sakura Pulse Ring */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-10 rounded-full border border-aurix-sakura/50 shadow-[0_0_20px_rgba(255,183,201,0.3)]"
              />
              {/* Central Glowing Core */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-aurix-primary via-aurix-cyan to-aurix-sakura flex items-center justify-center shadow-[0_0_40px_rgba(0,217,255,0.7)]">
                <Cpu className="w-8 h-8 text-aurix-bg animate-pulse" />
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-xs tracking-[0.35em] text-aurix-cyan font-mono"
            >
              SYNCHRONISING NEURAL CORE...
            </motion.p>
          </motion.div>
        )}

        {/* SCENE 4: AURIX REVEAL */}
        {scene === 4 && (
          <motion.div
            key="scene-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center px-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aurix-primary/10 border border-aurix-cyan/30 text-aurix-cyan text-[11px] font-mono tracking-widest mb-6 shadow-[0_0_15px_rgba(0,217,255,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-aurix-sakura" />
              FINANCIAL INTELLIGENCE SYSTEM
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-aurix-white via-aurix-cyan to-aurix-sakura font-display mb-4">
              AURIX
            </h1>

            <p className="text-sm sm:text-base md:text-lg font-light tracking-[0.35em] text-aurix-muted uppercase">
              INTELLIGENCE BEYOND NUMBERS.
            </p>
          </motion.div>
        )}

        {/* SCENE 5 & 6: SYSTEM INITIALISATION */}
        {(scene === 5 || scene === 6) && (
          <motion.div
            key="scene-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md px-6 flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-full border border-aurix-cyan/50 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(0,217,255,0.3)]">
              <Cpu className="w-6 h-6 text-aurix-cyan animate-spin-slow" />
            </div>

            <div className="w-full space-y-2 mb-8 font-mono text-xs">
              {initMessages.slice(0, initStep + 1).map((msg, idx) => (
                <motion.div
                  key={msg}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-center justify-between p-2 rounded bg-aurix-card/60 border ${
                    idx === initStep
                      ? 'border-aurix-cyan/40 text-aurix-cyan shadow-[0_0_10px_rgba(0,217,255,0.15)]'
                      : 'border-aurix-border/40 text-aurix-muted'
                  }`}
                >
                  <span className="tracking-wider">{msg}</span>
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      idx === initStep ? 'text-aurix-cyan animate-pulse' : 'text-emerald-400'
                    }`}
                  />
                </motion.div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-900/80 rounded-full h-1.5 overflow-hidden border border-aurix-border">
              <motion.div
                className="h-full bg-gradient-to-r from-aurix-primary via-aurix-cyan to-aurix-sakura"
                initial={{ width: '0%' }}
                animate={{ width: `${((initStep + 1) / initMessages.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
