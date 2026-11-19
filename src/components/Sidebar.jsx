import React, { useState } from 'react';
import { 
  Bot, 
  Users, 
  Plus, 
  Search, 
  MessageSquare, 
  Settings, 
  Sparkles, 
  Sun, 
  Moon, 
  Trash2, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  Headphones
} from 'lucide-react';
import { AI_PERSONAS } from '../services/aiEngine';
import { HUMAN_CONTACTS } from '../services/humanEngine';
import { sounds } from '../services/soundEffects';

export default function Sidebar({
  mode,
  setMode,
  activePersona,
  setActivePersona,
  activeContact,
  setActiveContact,
  chatSessions,
  activeSessionId,
  setActiveSessionId,
  createNewSession,
  deleteSession,
  onOpenSettings,
  currentTheme,
  setTheme,
  isOpen,
  setIsOpen
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = chatSessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className={`
      fixed md:relative z-30 inset-y-0 left-0 w-80 
      bg-[var(--sidebar-bg)] border-r border-[var(--border-color)] 
      flex flex-col transition-all duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      {/* Brand Header */}
      <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-sky-400 to-rose-600 flex items-center justify-center shadow-lg shadow-sky-500/25 text-white font-black text-xl border border-sky-400/30">
            💬
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-[var(--text-main)] flex items-center gap-1.5 leading-tight">
              Omni<span className="gradient-text">Chat</span>
            </h1>
            <p className="text-xs text-[var(--text-muted)] font-medium flex items-center gap-1">
              <span>Sky Cloud Hub</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" title="Scarlet live signal" />
            </p>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          onClick={() => {
            createNewSession();
            sounds.playSend();
          }}
          title="New Chat Session"
          className="p-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 hover:text-sky-300 transition-all border border-sky-500/25 hover:border-rose-500/40 flex items-center justify-center group"
        >
          <Plus className="w-5 h-5 group-hover:scale-110 transition-transform text-sky-400 group-hover:text-rose-400" />
        </button>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="p-3">
        <div className="p-1 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)] flex items-center gap-1 shadow-inner">
          <button
            onClick={() => {
              setMode('ai');
              sounds.playSwitch();
            }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              mode === 'ai'
                ? 'bg-gradient-to-r from-sky-600 to-sky-500 text-white shadow-md shadow-sky-500/25'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Bot className="w-4 h-4 text-sky-200" />
            AI Chatbot
          </button>
          <button
            onClick={() => {
              setMode('human');
              sounds.playSwitch();
            }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              mode === 'human'
                ? 'bg-gradient-to-r from-sky-700 via-sky-600 to-rose-600 text-white shadow-md shadow-rose-500/25'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Users className="w-4 h-4 text-rose-200" />
            Human Agent
          </button>
        </div>
      </div>

      {/* Persona / Contact Selector */}
      <div className="px-3 py-2 border-b border-[var(--border-color)]">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2 px-1 flex items-center justify-between">
          <span>{mode === 'ai' ? 'Select AI Persona' : 'Live Human Team'}</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            {mode === 'ai' ? `${AI_PERSONAS.length} Active` : `${HUMAN_CONTACTS.length} Online`}
          </span>
        </div>

        <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
          {mode === 'ai' ? (
            AI_PERSONAS.map((persona) => {
              const isActive = activePersona.id === persona.id;
              return (
                <button
                  key={persona.id}
                  onClick={() => {
                    setActivePersona(persona);
                    sounds.playSwitch();
                  }}
                  className={`w-full p-2.5 rounded-xl text-left flex items-center gap-3 transition-all ${
                    isActive
                      ? 'bg-sky-500/20 border border-sky-400/50 text-[var(--text-main)] shadow-sm'
                      : 'hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-transparent'
                  }`}
                >
                  <span className="text-xl p-1.5 rounded-lg bg-slate-900/80 border border-sky-500/30 shadow-inner">
                    {persona.avatar}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-main)] truncate">{persona.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30 font-medium">
                        {persona.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">{persona.role}</p>
                  </div>
                </button>
              );
            })
          ) : (
            HUMAN_CONTACTS.map((contact) => {
              const isActive = activeContact.id === contact.id;
              return (
                <button
                  key={contact.id}
                  onClick={() => {
                    setActiveContact(contact);
                    sounds.playSwitch();
                  }}
                  className={`w-full p-2.5 rounded-xl text-left flex items-center gap-3 transition-all ${
                    isActive
                      ? 'bg-sky-500/20 border border-rose-500/50 text-[var(--text-main)] shadow-sm'
                      : 'hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-transparent'
                  }`}
                >
                  <div className="relative">
                    <span className="text-xl p-1.5 rounded-lg bg-slate-900/80 border border-sky-500/30 block">
                      {contact.avatar}
                    </span>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-900 ${
                      contact.status === 'online' ? 'bg-sky-400 ring-1 ring-sky-400' : 'bg-rose-500 ring-1 ring-rose-500'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-main)] truncate">{contact.name}</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">{contact.role}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* History Search & Session List */}
      <div className="flex-1 flex flex-col min-h-0 p-3">
        <div className="relative mb-2">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-sky-400/70" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-sky-300/40 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30"
          />
        </div>

        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1 px-1">
          Recent Chats ({filteredSessions.length})
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {filteredSessions.length === 0 ? (
            <div className="text-center py-6 text-xs text-[var(--text-muted)]">
              No conversations found.
            </div>
          ) : (
            filteredSessions.map((session) => {
              const isActive = session.id === activeSessionId;
              return (
                <div
                  key={session.id}
                  className={`group relative rounded-xl transition-all flex items-center ${
                    isActive 
                      ? 'bg-sky-500/20 text-[var(--text-main)] font-semibold border border-sky-400/40 border-l-4 border-l-rose-500 shadow-sm' 
                      : 'hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-transparent'
                  }`}
                >
                  <button
                    onClick={() => {
                      setActiveSessionId(session.id);
                      if (setIsOpen) setIsOpen(false);
                    }}
                    className="w-full text-left p-2.5 text-xs flex items-center gap-2.5 min-w-0 pr-8"
                  >
                    <MessageSquare className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-sky-400' : 'text-sky-500/60'}`} />
                    <span className="truncate">{session.title}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSession(session.id);
                    }}
                    title="Delete session"
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:text-rose-400 text-[var(--text-muted)] transition-opacity absolute right-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Footer Settings & Theme Bar */}
      <div className="p-3 border-t border-[var(--border-color)] bg-slate-950/40 space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-semibold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            Theme Style
          </span>
          <div className="flex items-center gap-1 bg-[var(--bg-card)] p-1 rounded-lg border border-[var(--border-color)]">
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded transition-all ${currentTheme === 'dark' ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/40' : 'hover:text-white'}`}
              title="Sky Cloud (Night)"
            >
              <Moon className="w-3 h-3" />
            </button>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded transition-all ${currentTheme === 'light' ? 'bg-sky-400 text-slate-900 shadow-sm' : 'hover:text-white'}`}
              title="Cloud Day (Airy)"
            >
              <Sun className="w-3 h-3" />
            </button>
            <button
              onClick={() => setTheme('cyberpunk')}
              className={`p-1.5 rounded transition-all ${currentTheme === 'cyberpunk' ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/40' : 'hover:text-white'}`}
              title="Scarlet Dusk"
            >
              <Sparkles className="w-3 h-3" />
            </button>
          </div>
        </div>

        <button
          onClick={onOpenSettings}
          className="w-full p-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] hover:border-sky-400/40 text-xs font-semibold text-[var(--text-main)] flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-sky-400" />
            <span>Settings & API Key</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
        </button>
      </div>
    </aside>
  );
}
