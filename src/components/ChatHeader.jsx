import React from 'react';
import { 
  Bot, 
  Users, 
  Volume2, 
  VolumeX, 
  Trash2, 
  Download, 
  Settings, 
  Menu, 
  CheckCircle,
  Sparkles,
  Zap
} from 'lucide-react';
import { sounds } from '../services/soundEffects';

export default function ChatHeader({
  mode,
  setMode,
  activePersona,
  activeContact,
  isVoiceActive,
  setIsVoiceActive,
  onClearChat,
  onExportChat,
  onOpenSettings,
  isMobileOpen,
  setIsMobileOpen
}) {
  const currentEntity = mode === 'ai' ? activePersona : activeContact;

  return (
    <header className="px-4 py-3 bg-[var(--bg-card)] backdrop-blur-md border-b border-[var(--border-color)] flex items-center justify-between z-10">
      {/* Left: Avatar & Mode Status */}
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 flex items-center justify-center text-xl shadow-md">
            {currentEntity.avatar}
          </div>
          <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${
            mode === 'ai' ? 'bg-indigo-500 animate-pulse' : (currentEntity.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500')
          }`} />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
              {currentEntity.name}
            </h2>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              mode === 'ai' 
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' 
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            }`}>
              {mode === 'ai' ? `AI Persona • ${currentEntity.badge}` : `Human Support • ${currentEntity.role}`}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            {mode === 'ai' ? (
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                {currentEntity.role}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle className="w-3 h-3" />
                {currentEntity.statusText}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Right Controls & Quick Actions */}
      <div className="flex items-center gap-1.5">
        {/* Quick Mode Toggle Pill */}
        <button
          onClick={() => {
            setMode(mode === 'ai' ? 'human' : 'ai');
            sounds.playSwitch();
          }}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-xs font-semibold text-indigo-300 transition-all"
        >
          {mode === 'ai' ? (
            <>
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>Switch to Human</span>
            </>
          ) : (
            <>
              <Bot className="w-3.5 h-3.5 text-indigo-400" />
              <span>Switch to AI</span>
            </>
          )}
        </button>

        {/* Text-to-Speech Voice Toggle */}
        <button
          onClick={() => {
            setIsVoiceActive(!isVoiceActive);
            sounds.playSwitch();
          }}
          title={isVoiceActive ? "Voice narration active (Click to mute)" : "Voice narration muted (Click to enable)"}
          className={`p-2 rounded-xl border transition-all ${
            isVoiceActive 
              ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30' 
              : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          {isVoiceActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Export Chat */}
        <button
          onClick={onExportChat}
          title="Export Conversation"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Clear Chat */}
        <button
          onClick={onClearChat}
          title="Clear Conversation"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-rose-400 transition-colors"
        >
          <Trash2 className="w-4 h-4 text-rose-400/80" />
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          title="Open Settings"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
