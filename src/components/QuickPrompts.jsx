import React from 'react';
import { Sparkles, Code, PenTool, HelpCircle, LifeBuoy } from 'lucide-react';

export default function QuickPrompts({ mode, activePersona, onSelectPrompt }) {
  let prompts = [];

  if (mode === 'ai') {
    if (activePersona.id === 'atlas') {
      prompts = [
        { icon: Code, text: "Write a React component for a stateful counter" },
        { icon: Code, text: "How to use CSS Glassmorphism effects with sky-blue tones?" },
        { icon: Code, text: "Explain React useEffect hook with practical examples" }
      ];
    } else if (activePersona.id === 'luna') {
      prompts = [
        { icon: PenTool, text: "Write a story about an AI living above the clouds" },
        { icon: PenTool, text: "Brainstorm 5 catchy headlines for a cloud software brand" },
        { icon: PenTool, text: "Draft an engaging welcome email with scarlet red accents" }
      ];
    } else if (activePersona.id === 'echo') {
      prompts = [
        { icon: LifeBuoy, text: "How do I switch between AI and Human chat?" },
        { icon: LifeBuoy, text: "What features are included in OmniChat?" },
        { icon: LifeBuoy, text: "How do I export and save my chat sessions?" }
      ];
    } else {
      prompts = [
        { icon: Sparkles, text: "What can you help me with today?" },
        { icon: Code, text: "Explain how React and Vite work together" },
        { icon: PenTool, text: "Give me 3 creative tech startup concepts for 2026" }
      ];
    }
  } else {
    prompts = [
      { icon: HelpCircle, text: "Hi! Can you help me with pricing and features?" },
      { icon: HelpCircle, text: "I have a technical question about the cloud theme" },
      { icon: HelpCircle, text: "Can I schedule a quick live demo with your team?" }
    ];
  }

  return (
    <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5 flex-shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-sky-400" />
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
        Suggestions:
      </span>
      {prompts.map((p, i) => {
        const Icon = p.icon;
        return (
          <button
            key={i}
            onClick={() => onSelectPrompt(p.text)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-card)] hover:bg-sky-500/20 border border-[var(--border-color)] hover:border-sky-400/50 text-xs text-[var(--text-muted)] hover:text-white flex-shrink-0 transition-all shadow-sm group"
          >
            <Icon className="w-3 h-3 text-sky-400 group-hover:text-rose-400 transition-colors" />
            <span>{p.text}</span>
          </button>
        );
      })}
    </div>
  );
}
