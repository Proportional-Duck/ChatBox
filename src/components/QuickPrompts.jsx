import React from 'react';
import { Sparkles, Code, PenTool, HelpCircle, LifeBuoy } from 'lucide-react';

export default function QuickPrompts({ mode, activePersona, onSelectPrompt }) {
  let prompts = [];

  if (mode === 'ai') {
    if (activePersona.id === 'atlas') {
      prompts = [
        { icon: Code, text: "Write a React component for a stateful counter" },
        { icon: Code, text: "How to use CSS Glassmorphism effects?" },
        { icon: Code, text: "Explain React useEffect hook with examples" }
      ];
    } else if (activePersona.id === 'luna') {
      prompts = [
        { icon: PenTool, text: "Write a story about an AI that learns empathy" },
        { icon: PenTool, text: "Brainstorm 5 catchy headlines for a tech product" },
        { icon: PenTool, text: "Draft an engaging welcome email for new users" }
      ];
    } else if (activePersona.id === 'echo') {
      prompts = [
        { icon: LifeBuoy, text: "How do I switch between AI and Human chat?" },
        { icon: LifeBuoy, text: "What features are included in OmniChat?" },
        { icon: LifeBuoy, text: "How do I save and export my chat history?" }
      ];
    } else {
      prompts = [
        { icon: Sparkles, text: "What can you help me with today?" },
        { icon: Code, text: "Explain how React and Vite work together" },
        { icon: PenTool, text: "Give me 3 creative business ideas for 2026" }
      ];
    }
  } else {
    prompts = [
      { icon: HelpCircle, text: "Hi! Can you help me with pricing and features?" },
      { icon: HelpCircle, text: "I have a technical question about my app" },
      { icon: HelpCircle, text: "Can I schedule a quick demo with your team?" }
    ];
  }

  return (
    <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1 flex-shrink-0">
        <Sparkles className="w-3 h-3 text-indigo-400" />
        Suggestions:
      </span>
      {prompts.map((p, i) => {
        const Icon = p.icon;
        return (
          <button
            key={i}
            onClick={() => onSelectPrompt(p.text)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-card)] hover:bg-indigo-600/20 border border-[var(--border-color)] hover:border-indigo-500/40 text-xs text-[var(--text-muted)] hover:text-indigo-200 flex-shrink-0 transition-all"
          >
            <Icon className="w-3 h-3 text-indigo-400" />
            <span>{p.text}</span>
          </button>
        );
      })}
    </div>
  );
}
