import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, Radio, AlertCircle, ShieldCheck, Send } from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceInput: (text: string) => void;
  isProcessing?: boolean;
}

type MicPermissionState = 'unknown' | 'prompt' | 'granted' | 'denied';

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onVoiceInput,
  isProcessing = false,
}) => {
  const [deviceAvailable, setDeviceAvailable] = useState(false);
  const [micPermission, setMicPermission] = useState<MicPermissionState>('unknown');
  const [isListening, setIsListening] = useState(false);
  const [wakeWordPreference, setWakeWordPreference] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [textAlternative, setTextAlternative] = useState('');
  const [language, setLanguage] = useState<'en-US' | 'ta-IN'>('en-US');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!isOpen) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup stop errors
        }
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setDeviceAvailable(false);
      setIsListening(false);
      setErrorMessage('Speech Recognition is not supported in this browser. Use the text alternative below.');
      return;
    }

    setDeviceAvailable(true);
    setErrorMessage(null);

    // Check browser permission status without starting microphone automatically
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: 'microphone' as PermissionName })
        .then((status) => {
          setMicPermission(status.state as MicPermissionState);
          status.onchange = () => {
            setMicPermission(status.state as MicPermissionState);
          };
        })
        .catch(() => {
          setMicPermission('prompt');
        });
    } else {
      setMicPermission('prompt');
    }
  }, [isOpen]);

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
  };

  const startListening = async () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setDeviceAvailable(false);
      setErrorMessage('Speech Recognition is unavailable in this browser. Use the text input below.');
      return;
    }

    // Request explicit microphone permission before initializing SpeechRecognition
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
        setMicPermission('granted');
      } catch {
        setMicPermission('denied');
        setIsListening(false);
        setErrorMessage('Microphone permission denied. Allow microphone access in your browser site settings or use the text alternative below.');
        return;
      }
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
      if (event.error === 'not-allowed') {
        setMicPermission('denied');
        setErrorMessage('Microphone permission denied. Click the lock/site-settings icon in your browser bar to allow access, then retry.');
      } else {
        setErrorMessage(`Voice service status: ${event.error}`);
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

      const lastResult = event.results[event.results.length - 1];
      if (lastResult.isFinal) {
        let cleanText = current.trim();
        if (wakeWordPreference && cleanText.toLowerCase().includes('aurix')) {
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
    } catch {
      setIsListening(false);
      setErrorMessage('Could not start speech recognition. Please try again or use text input.');
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = textAlternative.trim();
    if (!cleaned) return;
    onVoiceInput(cleaned);
    setTextAlternative('');
  };

  // Wake-word status must NEVER report ON when listening/device/permission is unavailable
  const wakeWordActive = wakeWordPreference && deviceAvailable && micPermission === 'granted' && isListening;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="voice-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-aurix-cyan/40 shadow-[0_0_50px_rgba(0,217,255,0.25)] flex flex-col items-center text-center"
        >
          <button
            onClick={() => {
              stopListening();
              onClose();
            }}
            aria-label="Close voice assistant modal"
            title="Close voice assistant"
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-aurix-card/60 text-aurix-muted hover:text-aurix-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-aurix-cyan/10 border border-aurix-cyan/30 text-aurix-cyan text-xs font-mono mb-4">
            <Radio className={`w-3.5 h-3.5 ${isListening ? 'animate-pulse text-emerald-400' : 'text-aurix-muted'}`} />
            VOICE INTELLIGENCE • {isListening ? 'LISTENING' : 'IDLE'}
          </div>

          <h3 id="voice-modal-title" className="text-xl sm:text-2xl font-display font-bold text-aurix-white mb-2">
            Voice &amp; Text Assistant
          </h3>

          {/* Explicit Status Matrix: Device / Permission / Listening / Wake-Word */}
          <div className="w-full grid grid-cols-2 gap-2 text-[11px] font-mono mb-4 text-left">
            <div className="p-2 rounded-xl bg-aurix-card/70 border border-aurix-border/40">
              <span className="text-aurix-muted block">Device Support:</span>
              <span className={deviceAvailable ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                {deviceAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}
              </span>
            </div>
            <div className="p-2 rounded-xl bg-aurix-card/70 border border-aurix-border/40">
              <span className="text-aurix-muted block">Mic Permission:</span>
              <span className={micPermission === 'granted' ? 'text-emerald-300 font-bold' : micPermission === 'denied' ? 'text-rose-300 font-bold' : 'text-amber-300 font-bold'}>
                {micPermission.toUpperCase()}
              </span>
            </div>
            <div className="p-2 rounded-xl bg-aurix-card/70 border border-aurix-border/40">
              <span className="text-aurix-muted block">Active Listening:</span>
              <span className={isListening ? 'text-emerald-300 font-bold' : 'text-aurix-muted font-bold'}>
                {isListening ? 'ACTIVE' : 'STOPPED'}
              </span>
            </div>
            <div className="p-2 rounded-xl bg-aurix-card/70 border border-aurix-border/40">
              <span className="text-aurix-muted block">Wake-Word ("AURIX"):</span>
              <span className={wakeWordActive ? 'text-emerald-300 font-bold' : 'text-aurix-muted font-bold'}>
                {wakeWordActive ? 'ON' : wakeWordPreference ? 'STANDBY (NOT LISTENING)' : 'OFF'}
              </span>
            </div>
          </div>

          {/* Start / Stop Listening Control */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={isListening ? stopListening : startListening}
              disabled={!deviceAvailable || isProcessing}
              aria-label={isListening ? 'Stop microphone listening' : 'Start microphone listening'}
              className={`px-5 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-2 transition-all disabled:opacity-40 ${
                isListening
                  ? 'bg-rose-600/80 hover:bg-rose-600 text-white border border-rose-400'
                  : 'bg-aurix-cyan text-[#080D18] hover:opacity-90'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {isListening ? 'Stop Listening' : 'Start Listening'}
            </button>

            <select
              aria-label="Voice recognition language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en-US' | 'ta-IN')}
              className="bg-aurix-bg/80 border border-aurix-border rounded-xl px-3 py-2 text-xs font-mono text-aurix-white"
            >
              <option value="en-US">English (US)</option>
              <option value="ta-IN">Tamil (IN)</option>
            </select>

            <button
              onClick={() => setWakeWordPreference((v) => !v)}
              aria-pressed={wakeWordPreference}
              aria-label="Toggle wake-word preference"
              className="px-3 py-2 rounded-xl bg-aurix-card border border-aurix-border text-xs font-mono text-aurix-muted hover:text-aurix-white"
            >
              Wake Pref: {wakeWordPreference ? 'Wanted' : 'Off'}
            </button>
          </div>

          {/* Live Transcript or Error */}
          <div aria-live="polite" className="w-full min-h-[44px] p-3 rounded-xl bg-aurix-bg/70 border border-aurix-border/50 text-xs font-mono text-aurix-white mb-4 text-left">
            {errorMessage ? (
              <span className="text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </span>
            ) : transcript ? (
              <span>{transcript}</span>
            ) : (
              <span className="text-aurix-muted">
                {isListening ? 'Listening... speak clearly.' : 'Microphone is off. Click "Start Listening" to grant permission or use the text input below.'}
              </span>
            )}
          </div>

          {/* Text Alternative */}
          <form onSubmit={handleTextSubmit} className="w-full flex gap-2 mb-4">
            <input
              type="text"
              aria-label="Text alternative to voice input"
              value={textAlternative}
              onChange={(e) => setTextAlternative(e.target.value)}
              placeholder="Text alternative: type your question or command..."
              className="flex-1 bg-aurix-bg/80 border border-aurix-border rounded-xl px-3 py-2 text-xs font-sans text-aurix-white"
            />
            <button
              type="submit"
              aria-label="Send text input"
              className="px-3.5 py-2 rounded-xl bg-aurix-primary text-white text-xs font-mono flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              Send
            </button>
          </form>

          {/* Audio Processing Privacy Disclosure */}
          <div className="w-full p-3 rounded-xl bg-aurix-card/60 border border-aurix-border/40 text-[10px] font-mono text-aurix-muted text-left flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-aurix-cyan shrink-0 mt-0.5" />
            <span>
              <strong>Audio Privacy Disclosure:</strong> Audio is processed only while Active Listening is ON. Transcription uses your browser&apos;s Web Speech service; AURIX does not store or retain raw audio recordings. Click &ldquo;Stop Listening&rdquo; or close this dialog at any time to disable audio capture.
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
