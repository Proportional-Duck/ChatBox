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
          className="md:hidden p-2 rounded-xl bg-slate-900/80 border border-sky-500/30 text-sky-300"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-sky-400/40 flex items-center justify-center text-xl shadow-md shadow-sky-950/40">
            {currentEntity.avatar}
          </div>
          <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${
            mode === 'ai' ? 'bg-sky-400 animate-pulse ring-1 ring-sky-300' : (currentEntity.status === 'online' ? 'bg-sky-400' : 'bg-rose-500 ring-1 ring-rose-400')
          }`} />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
              {currentEntity.name}
            </h2>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${
              mode === 'ai' 
                ? 'bg-sky-500/15 text-sky-300 border-sky-400/30' 
                : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${mode === 'ai' ? 'bg-sky-400' : 'bg-rose-500'}`} />
              {mode === 'ai' ? `AI Persona • ${currentEntity.badge}` : `Human Support • ${currentEntity.role}`}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            {mode === 'ai' ? (
              <span className="flex items-center gap-1 text-sky-300/80">
                <Sparkles className="w-3 h-3 text-sky-400" />
                {currentEntity.role}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-sky-400">
                <CheckCircle className="w-3 h-3 text-rose-400" />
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
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/30 hover:border-rose-500/40 text-xs font-semibold text-sky-200 transition-all shadow-sm"
        >
          {mode === 'ai' ? (
            <>
              <Users className="w-3.5 h-3.5 text-rose-400" />
              <span>Switch to Human</span>
            </>
          ) : (
            <>
              <Bot className="w-3.5 h-3.5 text-sky-400" />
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
              ? 'bg-sky-600 text-white border-sky-400 shadow-md shadow-sky-500/30' 
              : 'bg-[var(--bg-card)] border-[var(--border-color)] hover:border-sky-400/40 text-[var(--text-muted)] hover:text-sky-300'
          }`}
        >
          {isVoiceActive ? <Volume2 className="w-4 h-4 text-white" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Export Chat */}
        <button
          onClick={onExportChat}
          title="Export Conversation"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-sky-400/40 text-[var(--text-muted)] hover:text-sky-300 transition-colors"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Clear Chat */}
        <button
          onClick={onClearChat}
          title="Clear Conversation"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-rose-500/40 text-[var(--text-muted)] hover:text-rose-400 transition-colors group"
        >
          <Trash2 className="w-4 h-4 text-rose-400/80 group-hover:text-rose-400" />
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          title="Open Settings"
          className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-sky-400/40 text-[var(--text-muted)] hover:text-sky-300 transition-colors"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
