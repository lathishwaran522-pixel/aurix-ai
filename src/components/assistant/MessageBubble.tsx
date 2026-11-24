import React, { useState } from 'react';
import { Copy, Check, Volume2, ThumbsUp, ThumbsDown, Download, Sparkles, User, Cpu } from 'lucide-react';
import { ChatMessage } from '../../types';
import { ResponseStructure } from './ResponseStructure';
import { MathRenderer } from './MathRenderer';

interface MessageBubbleProps {
  message: ChatMessage;
  onSpeak?: (text: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onSpeak }) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReport = () => {
    const element = document.createElement("a");
    const file = new Blob([message.content], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `AURIX_FINANCE_REPORT_${Date.now()}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const isAssistant = message.role === 'assistant';

  // Format content with inline and block math
  const renderFormattedContent = (content: string) => {
    // Split by block math $$...$$
    const blockParts = content.split(/(\$\$[\s\S]*?\$\$)/g);

    return blockParts.map((part, pIdx) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const mathExpr = part.slice(2, -2).trim();
        return <MathRenderer key={pIdx} math={mathExpr} block={true} />;
      }

      // Inside normal text, look for inline math $...$
      const inlineParts = part.split(/(\$[^\$\n]+\$)/g);
      return (
        <span key={pIdx}>
          {inlineParts.map((sub, sIdx) => {
            if (sub.startsWith('$') && sub.endsWith('$')) {
              const inlineMath = sub.slice(1, -1);
              return <MathRenderer key={sIdx} math={inlineMath} block={false} />;
            }
            return <span key={sIdx}>{sub}</span>;
          })}
        </span>
      );
    });
  };

  return (
    <div className={`flex gap-3 my-4 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-aurix-primary via-aurix-cyan to-aurix-sakura flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,217,255,0.4)] mt-1">
          <Cpu className="w-4 h-4 text-aurix-bg" />
        </div>
      )}

      <div className={`max-w-[85%] sm:max-w-[78%] flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}>
        {/* Header with agent & timestamp */}
        <div className="flex items-center gap-2 mb-1 text-[11px] font-mono text-aurix-muted">
          <span>{isAssistant ? (message.agent ? `${message.agent.toUpperCase()} AGENT` : 'AURIX JARVIS') : 'YOU'}</span>
          <span>•</span>
          <span>{message.timestamp}</span>
          {message.model && (
            <span className="hidden sm:inline-block px-1.5 py-0.2 bg-aurix-card rounded text-[9px] border border-aurix-border text-aurix-cyan">
              {message.model}
            </span>
          )}
        </div>

        {/* Message Card */}
        <div
          className={`p-4 rounded-2xl text-sm leading-relaxed ${
            isAssistant
              ? 'glass-panel text-aurix-white border border-aurix-border/70 rounded-tl-sm shadow-lg'
              : 'bg-gradient-to-r from-blue-700 to-aurix-primary text-white rounded-tr-sm shadow-md'
          }`}
        >
          {/* Main Content */}
          <div className="whitespace-pre-wrap font-sans">
            {renderFormattedContent(message.content)}
          </div>

          {/* Structured Response Breakdown */}
          {isAssistant && (
            <ResponseStructure
              structuredData={message.structuredData}
              verification={message.verification}
              mode={message.mode}
            />
          )}

          {/* Actions Bar for Assistant Responses */}
          {isAssistant && (
            <div className="mt-3 pt-2.5 border-t border-aurix-border/30 flex items-center justify-between text-xs text-aurix-muted">
              <div className="flex items-center gap-1">
                <button
                  onClick={handleCopy}
                  className="p-1.5 hover:text-aurix-white hover:bg-aurix-card/60 rounded transition-colors"
                  title="Copy response"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                {onSpeak && (
                  <button
                    onClick={() => onSpeak(message.content)}
                    className="p-1.5 hover:text-aurix-cyan hover:bg-aurix-card/60 rounded transition-colors"
                    title="Read aloud"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={handleDownloadReport}
                  className="p-1.5 hover:text-aurix-sakura hover:bg-aurix-card/60 rounded transition-colors"
                  title="Download report (.md)"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setFeedback('up')}
                  className={`p-1.5 rounded transition-colors ${
                    feedback === 'up' ? 'text-emerald-400 bg-emerald-500/10' : 'hover:text-aurix-white hover:bg-aurix-card/60'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setFeedback('down')}
                  className={`p-1.5 rounded transition-colors ${
                    feedback === 'down' ? 'text-rose-400 bg-rose-500/10' : 'hover:text-aurix-white hover:bg-aurix-card/60'
                  }`}
                  title="Inaccurate"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {!isAssistant && (
        <div className="w-8 h-8 rounded-full bg-slate-700/80 border border-slate-600 flex items-center justify-center shrink-0 mt-1">
          <User className="w-4 h-4 text-aurix-white" />
        </div>
      )}
    </div>
  );
};
