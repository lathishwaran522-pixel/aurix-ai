import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import { AIMode } from '../../types';

interface AICoreAnimationProps {
  mode: AIMode;
  isStreaming?: boolean;
  isSpeaking?: boolean;
  activeAgent?: string;
  onClick?: () => void;
}

export const AICoreAnimation: React.FC<AICoreAnimationProps> = ({
  mode,
  isStreaming = false,
  isSpeaking = false,
  activeAgent = 'Supervisor',
  onClick,
}) => {
  // Theme colors depending on mode
  const modeColors = {
    student: {
      border: 'border-emerald-400/40',
      glow: 'shadow-[0_0_30px_rgba(52,211,153,0.3)]',
      core: 'from-blue-600 via-teal-500 to-emerald-400',
      badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    },
    professional: {
      border: 'border-aurix-cyan/40',
      glow: 'shadow-[0_0_35px_rgba(0,217,255,0.35)]',
      core: 'from-aurix-primary via-aurix-cyan to-blue-400',
      badge: 'bg-aurix-cyan/10 text-aurix-cyan border-aurix-cyan/30',
    },
    jarvis: {
      border: 'border-aurix-sakura/50',
      glow: 'shadow-[0_0_35px_rgba(255,183,201,0.35)]',
      core: 'from-aurix-primary via-purple-500 to-aurix-sakura',
      badge: 'bg-aurix-sakura/10 text-aurix-sakura border-aurix-sakura/30',
    },
  }[mode];

  return (
    <div
      onClick={onClick}
      className="relative flex flex-col items-center justify-center p-3 cursor-pointer group select-none"
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        {/* Outer orbital ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: isStreaming ? 4 : 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className={`absolute inset-0 rounded-full border border-dashed ${modeColors.border} ${modeColors.glow}`}
        />

        {/* Counter-rotating ring with dashes */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: isStreaming ? 6 : 14,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-2.5 rounded-full border border-aurix-primary/40 border-t-transparent border-b-transparent"
        />

        {/* Pulse glow ring */}
        <motion.div
          animate={{
            scale: isStreaming || isSpeaking ? [1, 1.15, 1] : [1, 1.05, 1],
            opacity: isStreaming ? [0.6, 1, 0.6] : [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute inset-4 rounded-full border ${modeColors.border} bg-cyan-500/5`}
        />

        {/* Central Core sphere */}
        <div
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr ${modeColors.core} flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110 duration-300 relative`}
        >
          <Cpu className="w-6 h-6 text-[#080D18] animate-pulse" />
          {isSpeaking && (
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-aurix-white"
            />
          )}
        </div>
      </div>

      {/* Mode & Agent Status Badge */}
      <div className="mt-2 flex items-center gap-1.5">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider border ${modeColors.badge} flex items-center gap-1`}
        >
          <Sparkles className="w-2.5 h-2.5" />
          {mode.toUpperCase()} MODE • {activeAgent}
        </span>
      </div>
    </div>
  );
};
