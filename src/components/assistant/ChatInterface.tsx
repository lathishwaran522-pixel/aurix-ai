import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Paperclip,
  Mic,
  RotateCcw,
  Sparkles,
  ArrowUp,
  Cpu,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Bot
} from 'lucide-react';
import { ChatMessage, AIMode, AgentType } from '../../types';
import { MessageBubble } from './MessageBubble';
import { AICoreAnimation } from './AICoreAnimation';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (content: string, attachments?: any[]) => void;
  isStreaming: boolean;
  mode: AIMode;
  activeAgent: AgentType;
  onOpenVoice: () => void;
  onClearChat: () => void;
  onSpeakText: (text: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isStreaming,
  mode,
  activeAgent,
  onOpenVoice,
  onClearChat,
  onSpeakText,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [attachments, setAttachments] = useState<{ name: string; size: number; type: string }[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSend = () => {
    if (!inputValue.trim() && attachments.length === 0) return;
    onSendMessage(inputValue.trim(), attachments);
    setInputValue('');
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Sample prompt suggestions based on mode
  const suggestedPrompts = {
    student: [
      "Prepare a Trial Balance from: Capital ₹50,000, Cash ₹15,000, Purchases ₹30,000, Sales ₹40,000, Creditors ₹5,000, Furniture ₹10,000.",
      "Calculate Price Elasticity of Demand if price rises from ₹20 to ₹25 and quantity falls from 100 to 80 units.",
      "Explain the Accounting Treatment of Depreciation with Straight Line Method formula and journal entries.",
      "Calculate National Income (NNP_fc) given GDP_mp = ₹10,000, Depreciation = ₹800, NIT = ₹1,200, NFIA = ₹250."
    ],
    professional: [
      "Perform a Liquidity and Solvency Analysis for a company with Current Assets ₹25L, Current Liabilities ₹12L, Inventory ₹6L, Debt ₹40L, Equity ₹60L.",
      "Calculate the Future Value of a monthly SIP of ₹15,000 for 10 years at an expected 12% annual return.",
      "Compute Break-Even Point in units and revenue if Fixed Costs = ₹5,00,000, Selling Price = ₹150, Variable Cost = ₹90.",
      "Evaluate DuPont Return on Equity (ROE) decomposition and capital structure leverage risk."
    ],
    jarvis: [
      "AURIX, verify our company's quarterly ledger balance and check for any debit-credit discrepancies.",
      "AURIX, what are my current financial targets and investment horizons in memory?",
      "AURIX, simulate an equity valuation scenario for an expanding retail commerce business.",
      "AURIX, prepare a comprehensive executive balance sheet briefing."
    ]
  }[mode];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 max-w-4xl w-full mx-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fadeIn">
            {/* Animated AI Core */}
            <AICoreAnimation
              mode={mode}
              isStreaming={isStreaming}
              activeAgent={activeAgent}
              onClick={onOpenVoice}
            />

            <h2 className="text-2xl sm:text-3xl font-display font-bold text-aurix-white mt-4 mb-2 tracking-wide">
              {mode === 'student' && 'Student Commerce Intelligence'}
              {mode === 'professional' && 'Institutional Financial Intelligence'}
              {mode === 'jarvis' && 'AURIX JARVIS Companion'}
            </h2>

            <p className="text-xs sm:text-sm text-aurix-muted max-w-lg mb-8 font-sans leading-relaxed">
              {mode === 'student' && 'Ask accounting numericals, journal entries, national income calculations, or economics formulas with verified step-by-step working notes.'}
              {mode === 'professional' && 'Execute corporate ratio analysis, DCF valuations, SIP projections, break-even thresholds, and balance sheet audits.'}
              {mode === 'jarvis' && 'Private voice companion exclusively configured for you. Zero public cross-data exposure.'}
            </p>

            {/* Suggested Prompts Cards */}
            <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {suggestedPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(p)}
                  className="p-3 rounded-2xl glass-panel-interactive text-left text-xs font-sans text-aurix-muted hover:text-aurix-white flex items-start gap-2.5 group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-aurix-cyan shrink-0 mt-0.5 group-hover:text-aurix-sakura transition-colors" />
                  <span className="line-clamp-2 leading-relaxed">{p}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} onSpeak={onSpeakText} />
            ))}
            {isStreaming && (
              <div className="flex items-center gap-2 text-xs font-mono text-aurix-cyan py-2 px-3 rounded-xl bg-aurix-card/60 border border-aurix-cyan/30 w-fit animate-pulse">
                <Cpu className="w-3.5 h-3.5 animate-spin-slow" />
                <span>AURIX {activeAgent.toUpperCase()} AGENT IS REASONING & VERIFYING MATH...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Composer Dock */}
      <div className="p-4 sm:p-5 bg-gradient-to-t from-[#080D18] via-[#080D18]/90 to-transparent shrink-0">
        <div className="max-w-4xl mx-auto">
          {/* Active File Attachments Tag */}
          {attachments.length > 0 && (
            <div className="flex items-center gap-2 mb-2">
              {attachments.map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-aurix-card border border-aurix-cyan/40 text-[11px] font-mono text-aurix-cyan">
                  <span>{f.name}</span>
                  <button onClick={() => setAttachments([])} className="hover:text-rose-400">×</button>
                </div>
              ))}
            </div>
          )}

          {/* Main Input Bar */}
          <div className="relative glass-panel rounded-2xl border border-aurix-border/70 focus-within:border-aurix-cyan/60 shadow-xl transition-all">
            <textarea
              rows={2}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                mode === 'student'
                  ? "Ask accounting problem, prepare balance sheet, or calculate PED..."
                  : mode === 'professional'
                  ? "Input company balance sheet metrics, calculate DCF, or compute ratios..."
                  : "Speak or type to AURIX JARVIS..."
              }
              className="w-full bg-transparent px-4 py-3 text-xs sm:text-sm text-aurix-white placeholder-aurix-darkMuted focus:outline-none resize-none font-sans leading-relaxed"
            />

            {/* Input Controls Footer */}
            <div className="px-3 pb-2.5 pt-1 flex items-center justify-between border-t border-aurix-border/30">
              <div className="flex items-center gap-1">
                {/* File Attachment */}
                <label className="p-2 rounded-xl text-aurix-muted hover:text-aurix-cyan hover:bg-aurix-card/60 transition-colors cursor-pointer" title="Attach financial document (PDF, Excel, CSV, Image)">
                  <Paperclip className="w-4 h-4" />
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.xlsx,.csv,.docx,.png,.jpg"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setAttachments([{ name: file.name, size: file.size, type: file.type }]);
                      }
                    }}
                  />
                </label>

                {/* Voice Button */}
                <button
                  type="button"
                  onClick={onOpenVoice}
                  className="p-2 rounded-xl text-aurix-muted hover:text-aurix-sakura hover:bg-aurix-card/60 transition-colors"
                  title="Voice dictation"
                >
                  <Mic className="w-4 h-4" />
                </button>

                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearChat}
                    className="p-2 rounded-xl text-aurix-muted hover:text-rose-400 hover:bg-aurix-card/60 transition-colors"
                    title="Clear current session"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Send Button */}
              <button
                type="button"
                onClick={handleSend}
                disabled={!inputValue.trim() && attachments.length === 0}
                className={`p-2.5 rounded-xl transition-all flex items-center justify-center ${
                  inputValue.trim() || attachments.length > 0
                    ? 'bg-gradient-to-r from-aurix-primary via-aurix-cyan to-aurix-sakura text-[#080D18] shadow-[0_0_15px_rgba(0,217,255,0.4)] hover:scale-105'
                    : 'bg-aurix-card text-aurix-darkMuted cursor-not-allowed'
                }`}
                title="Send instruction"
              >
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          <div className="mt-2 text-center text-[10px] font-mono text-aurix-darkMuted">
            AURIX FINANCE AI v2.4 • Deterministic Accounting Engine • Intelligence Beyond Numbers.
          </div>
        </div>
      </div>
    </div>
  );
};
