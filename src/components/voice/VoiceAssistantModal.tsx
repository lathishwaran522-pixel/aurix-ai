import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, X, Globe, Radio, Sparkles, AlertCircle } from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceInput: (text: string) => void;
  isProcessing?: boolean;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onVoiceInput,
  isProcessing = false,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [language, setLanguage] = useState<'en-US' | 'ta-IN'>('en-US');
  const [wakeWordEnabled, setWakeWordEnabled] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!isOpen) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    // Check Web Speech API support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setErrorMessage("Speech Recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;

    recognition.onstart = () => {
      setIsListening(true);
      setErrorMessage(null);
    };

    recognition.onerror = (event: any) => {
      console.warn("Speech recognition error:", event.error);
      if (event.error === 'not-allowed') {
        setErrorMessage("Microphone permission was denied. Please allow microphone access in your browser settings.");
      } else {
        setErrorMessage(`Voice service: ${event.error}`);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      let current = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);

      // Check for wake word or send when final
      const lastResult = event.results[event.results.length - 1];
      if (lastResult.isFinal) {
        let cleanText = current.trim();
        if (wakeWordEnabled && cleanText.toLowerCase().includes('aurix')) {
          cleanText = cleanText.replace(/aurix/gi, '').trim();
        }
        if (cleanText.length > 2) {
          onVoiceInput(cleanText);
          setTranscript('');
        }
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (e) {
      console.error(e);
    }

    return () => {
      recognition.stop();
    };
  }, [isOpen, language, wakeWordEnabled, onVoiceInput]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setErrorMessage(null);
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-aurix-cyan/40 shadow-[0_0_50px_rgba(0,217,255,0.25)] flex flex-col items-center text-center"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-aurix-card/60 text-aurix-muted hover:text-aurix-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-aurix-cyan/10 border border-aurix-cyan/30 text-aurix-cyan text-xs font-mono mb-6">
            <Radio className="w-3.5 h-3.5 animate-pulse text-aurix-cyan" />
            AURIX JARVIS • VOICE INTELLIGENCE
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-aurix-white mb-2">
            Speak to AURIX
          </h3>
          <p className="text-xs text-aurix-muted max-w-xs mb-8">
            Ask accounting, economics, financial questions or request ledger preparations directly.
          </p>

          {/* Central Pulsing Audio Orb */}
          <div className="relative w-36 h-36 flex items-center justify-center mb-8">
            {/* Wave rings */}
            {isListening && (
              <>
                <motion.div
                  animate={{ scale: [1, 1.8, 2.2], opacity: [0.6, 0.2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-aurix-cyan"
                />
                <motion.div
                  animate={{ scale: [1, 1.4, 1.8], opacity: [0.7, 0.3, 0] }}
                  transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-aurix-sakura"
                />
              </>
            )}

            <button
              onClick={toggleListening}
              className={`w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 relative z-10 ${
                isListening
                  ? 'bg-gradient-to-tr from-aurix-primary via-aurix-cyan to-aurix-sakura shadow-[0_0_40px_rgba(0,217,255,0.6)] scale-105'
                  : 'bg-aurix-card border border-aurix-border hover:border-aurix-cyan text-aurix-muted hover:text-aurix-white'
              }`}
            >
              {isListening ? (
                <Mic className="w-10 h-10 text-[#080D18] animate-pulse" />
              ) : (
                <MicOff className="w-10 h-10 text-aurix-muted" />
              )}
            </button>
          </div>

          {/* Live Transcript Box */}
          <div className="w-full min-h-[70px] p-3 rounded-xl bg-aurix-bg/70 border border-aurix-border/50 text-sm font-mono text-aurix-white flex items-center justify-center text-center mb-6">
            {isProcessing ? (
              <span className="text-aurix-cyan animate-pulse flex items-center gap-2 text-xs">
                <Sparkles className="w-4 h-4" />
                AURIX Intelligence is processing your calculation...
              </span>
            ) : transcript ? (
              <span>"{transcript}"</span>
            ) : (
              <span className="text-aurix-muted text-xs">
                {isListening ? "Listening... (e.g., 'AURIX, prepare a trial balance from these transactions')" : "Click microphone to start speaking"}
              </span>
            )}
          </div>

          {errorMessage && (
            <div className="p-3 mb-6 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Controls: Language and Wake Word */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-aurix-card border border-aurix-border text-aurix-muted">
              <Globe className="w-3.5 h-3.5 text-aurix-cyan" />
              <button
                onClick={() => setLanguage('en-US')}
                className={`px-1.5 py-0.5 rounded ${language === 'en-US' ? 'text-aurix-white font-bold bg-aurix-primary/20' : ''}`}
              >
                English
              </button>
              <span>|</span>
              <button
                onClick={() => setLanguage('ta-IN')}
                className={`px-1.5 py-0.5 rounded ${language === 'ta-IN' ? 'text-aurix-sakura font-bold bg-aurix-sakura/20' : ''}`}
              >
                தமிழ் (Tamil)
              </button>
            </div>

            {/* Wake Word Toggle */}
            <button
              onClick={() => setWakeWordEnabled(!wakeWordEnabled)}
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-colors ${
                wakeWordEnabled
                  ? 'bg-aurix-cyan/10 border-aurix-cyan/40 text-aurix-cyan'
                  : 'bg-aurix-card border-aurix-border text-aurix-muted'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              Wake-word "AURIX": {wakeWordEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
