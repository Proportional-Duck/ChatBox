import React, { useRef, useEffect, useState } from 'react';
import { 
  Copy, 
  Check, 
  Volume2, 
  ThumbsUp, 
  Heart, 
  Sparkles, 
  Terminal, 
  User, 
  Bot, 
  UserCheck,
  Share2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { speechService } from '../services/speechService';
import { sounds } from '../services/soundEffects';

export default function MessageList({
  messages,
  isTyping,
  typingEntity,
  onReactMessage,
  mode
}) {
  const messagesEndRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    sounds.playSend();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text, id) => {
    if (speakingId === id) {
      speechService.stopSpeaking();
      setSpeakingId(null);
    } else {
      setSpeakingId(id);
      speechService.speak(text, () => setSpeakingId(null));
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#0EA5E9', '#38BDF8', '#FF2400', '#F0F9FF']
    });
  };

  // Basic Markdown & Code Snippet Parser
  const renderFormattedContent = (content, msgId) => {
    const parts = content.split(/(```[\s\S]*?```)/g);

    return parts.map((part, idx) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        let language = 'code';
        let codeText = part.slice(3, -3).trim();

        if (lines.length > 0 && !lines[0].includes(' ') && lines[0].length < 15) {
          language = lines[0].trim() || 'code';
          codeText = lines.slice(1).join('\n');
        }

        const blockId = `${msgId}-code-${idx}`;

        return (
          <div key={idx} className="my-3 rounded-xl overflow-hidden border border-sky-500/30 bg-slate-950/90 shadow-lg font-mono text-xs">
            {/* Header bar */}
            <div className="px-3 py-1.5 bg-slate-900 border-b border-sky-500/20 flex items-center justify-between text-slate-400">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-400">
                <Terminal className="w-3.5 h-3.5" />
                {language}
              </span>
              <button
                onClick={() => copyToClipboard(codeText, blockId)}
                className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-slate-800 text-[10px] text-sky-300 transition-colors"
              >
                {copiedId === blockId ? (
                  <>
                    <Check className="w-3 h-3 text-sky-400" />
                    <span className="text-sky-400 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-sky-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            {/* Code Body */}
            <pre className="p-3 text-sky-100 overflow-x-auto text-[11px] leading-relaxed">
              <code>{codeText}</code>
            </pre>
          </div>
        );
      }

      return (
        <span key={idx} className="whitespace-pre-wrap">
          {parseInlineFormatting(part)}
        </span>
      );
    });
  };

  const parseInlineFormatting = (text) => {
    const boldRegex = /\*\*(.*?)\*\*/g;
    const parts = [];
    let lastIdx = 0;
    let match;

    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parts.push(text.substring(lastIdx, match.index));
      }
      parts.push(
        <strong key={match.index} className="font-bold text-white">
          {match[1]}
        </strong>
      );
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < text.length) {
      parts.push(text.substring(lastIdx));
    }
    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto py-12">
          <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-3xl mb-4 shadow-xl shadow-sky-500/15 relative">
            {mode === 'ai' ? '🤖' : '💬'}
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-rose-500 shadow-sm shadow-rose-500 animate-pulse" />
          </div>
          <h3 className="text-lg font-bold text-[var(--text-main)] mb-1">
            {mode === 'ai' ? 'AI Assistant Ready' : 'Live Human Support Online'}
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Send a message below to start talking! You can ask for code examples, technical advice, creative ideas, or connect with live human agents.
          </p>
        </div>
      ) : (
        messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isAI = msg.sender === 'ai';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 animate-pop ${
                isUser ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 shadow-md ${
                isUser
                  ? 'bg-gradient-to-tr from-sky-500 via-sky-400 to-rose-600 text-white shadow-sky-500/25'
                  : isAI
                  ? 'bg-slate-900 border border-sky-400/40 text-sky-400 shadow-sky-950/40'
                  : 'bg-slate-900 border border-rose-500/40 text-rose-400 shadow-rose-950/40'
              }`}>
                {isUser ? <User className="w-4 h-4" /> : (msg.avatar || (isAI ? <Bot className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />))}
              </div>

              {/* Bubble Body */}
              <div className={`max-w-[85%] sm:max-w-[75%] space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
                {/* Meta info */}
                <div className={`flex items-center gap-2 text-[10px] text-[var(--text-muted)] ${
                  isUser ? 'justify-end' : 'justify-start'
                }`}>
                  <span className="font-semibold text-sky-200">
                    {isUser ? 'You' : msg.senderName || (isAI ? 'AI Assistant' : 'Human Agent')}
                  </span>
                  <span>•</span>
                  <span>{msg.timestamp || 'Just now'}</span>
                </div>

                {/* Main bubble */}
                <div className={`p-4 rounded-2xl text-xs sm:text-sm border shadow-lg leading-relaxed ${
                  isUser
                    ? 'gradient-btn rounded-tr-none text-white border-transparent'
                    : isAI
                    ? 'bg-[var(--bot-msg-bg)] border-[var(--border-color)] text-[var(--text-main)] rounded-tl-none'
                    : 'bg-[var(--human-msg-bg)] border-rose-500/30 text-[var(--text-main)] rounded-tl-none'
                }`}>
                  {/* Image attachment preview if any */}
                  {msg.image && (
                    <div className="mb-3 rounded-xl overflow-hidden border border-sky-400/40 max-w-sm">
                      <img src={msg.image} alt="Attachment" className="w-full h-auto object-cover max-h-60" />
                    </div>
                  )}

                  {renderFormattedContent(msg.text, msg.id)}
                </div>

                {/* Actions & Reactions Bar */}
                {!isUser && (
                  <div className="flex items-center gap-1.5 pt-1 text-[10px]">
                    <button
                      onClick={() => handleSpeak(msg.text, msg.id)}
                      title="Read aloud"
                      className={`p-1 rounded hover:bg-slate-800 transition-colors ${
                        speakingId === msg.id ? 'text-rose-400 font-bold animate-pulse' : 'text-sky-300/70 hover:text-sky-200'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => copyToClipboard(msg.text, msg.id)}
                      title="Copy text"
                      className="p-1 rounded hover:bg-slate-800 text-sky-300/70 hover:text-sky-200 transition-colors"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-sky-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    {/* Quick Reactions */}
                    <div className="flex items-center gap-1 pl-2 border-l border-[var(--border-color)]">
                      <button
                        onClick={() => {
                          onReactMessage(msg.id, '👍');
                          triggerConfetti();
                        }}
                        className="hover:scale-125 transition-transform p-0.5"
                      >
                        👍
                      </button>
                      <button
                        onClick={() => {
                          onReactMessage(msg.id, '❤️');
                          triggerConfetti();
                        }}
                        className="hover:scale-125 transition-transform p-0.5"
                      >
                        ❤️
                      </button>
                      <button
                        onClick={() => onReactMessage(msg.id, '🚀')}
                        className="hover:scale-125 transition-transform p-0.5"
                      >
                        🚀
                      </button>
                      
                      {msg.reactions && msg.reactions.length > 0 && (
                        <div className="flex items-center gap-1 ml-1 px-1.5 py-0.5 rounded-full bg-slate-900 border border-sky-400/30 text-[10px]">
                          {msg.reactions.map((r, i) => (
                            <span key={i}>{r}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* Typing Indicator */}
      {isTyping && (
        <div className="flex items-center gap-3 animate-pop">
          <div className="w-8 h-8 rounded-xl bg-slate-900 border border-sky-400/40 flex items-center justify-center text-sm shadow-md">
            {typingEntity?.avatar || '💬'}
          </div>
          <div className="p-3 rounded-2xl bg-[var(--bot-msg-bg)] border border-[var(--border-color)] flex items-center gap-1.5">
            <span className="text-xs text-[var(--text-muted)] font-medium mr-1">
              {typingEntity?.name || 'Typing'} is typing
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 typing-dot-1" />
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300 typing-dot-2" />
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 typing-dot-3" />
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
