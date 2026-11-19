import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import QuickPrompts from './components/QuickPrompts';
import SettingsModal from './components/SettingsModal';
import { AI_PERSONAS, aiEngine } from './services/aiEngine';
import { HUMAN_CONTACTS, humanEngine } from './services/humanEngine';
import { speechService } from './services/speechService';
import { sounds } from './services/soundEffects';

const DEFAULT_SESSIONS = [
  {
    id: 'session-1',
    title: 'Welcome & System Setup',
    mode: 'ai',
    messages: [
      {
        id: 'msg-welcome-1',
        sender: 'ai',
        senderName: 'Nova AI',
        avatar: '✨',
        text: `Welcome to **OmniChat**! 🚀

I'm **Nova**, your free intelligent AI assistant. In this hybrid chat app, you can:

- 🤖 **Talk with AI**: Get code solutions, creative writing, or technical explanations.
- 👥 **Connect with Humans**: Switch to **Human Agent Mode** to talk with live support team members (Alex, Sarah, Marcus, Elena).
- 🎙️ **Voice & Narration**: Speak your messages with the microphone or hear replies read aloud.

Try typing a message below or pick a quick suggestion chip!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]
  }
];

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('omni_chat_theme') || 'dark');
  
  // Mode & Entity state
  const [mode, setMode] = useState('ai'); // 'ai' | 'human'
  const [activePersona, setActivePersona] = useState(AI_PERSONAS[0]);
  const [activeContact, setActiveContact] = useState(HUMAN_CONTACTS[0]);

  // Chat sessions state
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('omni_chat_sessions');
    return saved ? JSON.parse(saved) : DEFAULT_SESSIONS;
  });
  const [activeSessionId, setActiveSessionId] = useState(() => sessions[0]?.id || 'session-1');

  // UI States
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Apply theme attribute to root HTML
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('omni_chat_theme', theme);
  }, [theme]);

  // Persist sessions to localStorage
  useEffect(() => {
    localStorage.setItem('omni_chat_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // Current session object
  const currentSession = sessions.find(s => s.id === activeSessionId) || sessions[0];
  const messages = currentSession?.messages || [];

  // Create new session
  const createNewSession = () => {
    const newId = `session-${Date.now()}`;
    const entityName = mode === 'ai' ? activePersona.name : activeContact.name;
    const newSession = {
      id: newId,
      title: `Conversation with ${entityName}`,
      mode,
      messages: []
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newId);
  };

  // Delete session
  const deleteSession = (id) => {
    const updated = sessions.filter(s => s.id !== id);
    if (updated.length === 0) {
      const resetSession = {
        id: `session-${Date.now()}`,
        title: 'New Conversation',
        mode,
        messages: []
      };
      setSessions([resetSession]);
      setActiveSessionId(resetSession.id);
    } else {
      setSessions(updated);
      if (activeSessionId === id) {
        setActiveSessionId(updated[0].id);
      }
    }
  };

  // Add message to current session
  const appendMessage = (messageObj) => {
    setSessions(prev => prev.map(s => {
      if (s.id === activeSessionId) {
        // Auto update title if first message
        const title = s.messages.length === 0 
          ? (messageObj.text.slice(0, 24) + (messageObj.text.length > 24 ? '...' : '')) 
          : s.title;
        return {
          ...s,
          title,
          messages: [...s.messages, messageObj]
        };
      }
      return s;
    }));
  };

  // Handle user send message
  const handleSendMessage = async ({ text, image }) => {
    const userMsgId = `msg-user-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      sender: 'user',
      senderName: 'You',
      text,
      image,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    appendMessage(userMsg);
    setIsTyping(true);

    const botMsgId = `msg-reply-${Date.now()}`;
    let replyText = '';

    if (mode === 'ai') {
      // AI Persona Reply
      const botMsg = {
        id: botMsgId,
        sender: 'ai',
        senderName: activePersona.name,
        avatar: activePersona.avatar,
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessage(botMsg);

      replyText = await aiEngine.generateResponse({
        message: text,
        personaId: activePersona.id,
        history: messages,
        onChunk: (chunk) => {
          setSessions(prev => prev.map(s => {
            if (s.id === activeSessionId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === botMsgId ? { ...m, text: chunk } : m)
              };
            }
            return s;
          }));
        }
      });
    } else {
      // Live Human Agent Reply
      const humanMsg = {
        id: botMsgId,
        sender: 'human',
        senderName: activeContact.name,
        avatar: activeContact.avatar,
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      appendMessage(humanMsg);

      replyText = await humanEngine.generateHumanReply({
        message: text,
        contactId: activeContact.id,
        onChunk: (chunk) => {
          setSessions(prev => prev.map(s => {
            if (s.id === activeSessionId) {
              return {
                ...s,
                messages: s.messages.map(m => m.id === botMsgId ? { ...m, text: chunk } : m)
              };
            }
            return s;
          }));
        }
      });
    }

    setIsTyping(false);
    sounds.playReceive();

    // Voice Narration if active
    if (isVoiceActive && replyText) {
      speechService.speak(replyText);
    }
  };

  // React to message
  const handleReactMessage = (msgId, emoji) => {
    setSessions(prev => prev.map(s => {
      if (s.id === activeSessionId) {
        return {
          ...s,
          messages: s.messages.map(m => {
            if (m.id === msgId) {
              const reactions = m.reactions ? [...m.reactions, emoji] : [emoji];
              return { ...m, reactions };
            }
            return m;
          })
        };
      }
      return s;
    }));
  };

  // Clear current chat
  const handleClearChat = () => {
    setSessions(prev => prev.map(s => {
      if (s.id === activeSessionId) {
        return { ...s, messages: [] };
      }
      return s;
    }));
    sounds.playSend();
  };

  // Export Chat
  const handleExportChat = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(messages, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `OmniChat-Log-${activeSessionId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    sounds.playSend();
  };

  // Clear all storage
  const handleClearAllData = () => {
    localStorage.removeItem('omni_chat_sessions');
    setSessions(DEFAULT_SESSIONS);
    setActiveSessionId('session-1');
    setIsSettingsOpen(false);
    sounds.playSend();
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--bg-main)] text-[var(--text-main)]">
      {/* Sidebar Navigation */}
      <Sidebar
        mode={mode}
        setMode={setMode}
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        activeContact={activeContact}
        setActiveContact={setActiveContact}
        chatSessions={sessions}
        activeSessionId={activeSessionId}
        setActiveSessionId={setActiveSessionId}
        createNewSession={createNewSession}
        deleteSession={deleteSession}
        onOpenSettings={() => setIsSettingsOpen(true)}
        currentTheme={theme}
        setTheme={setTheme}
        isOpen={isMobileOpen}
        setIsOpen={setIsMobileOpen}
      />

      {/* Main Chat Workspace */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-sky-950/10 backdrop-blur-[2px] relative">
        {/* Header */}
        <ChatHeader
          mode={mode}
          setMode={setMode}
          activePersona={activePersona}
          activeContact={activeContact}
          isVoiceActive={isVoiceActive}
          setIsVoiceActive={setIsVoiceActive}
          onClearChat={handleClearChat}
          onExportChat={handleExportChat}
          onOpenSettings={() => setIsSettingsOpen(true)}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Quick Suggestion Chips */}
        <QuickPrompts
          mode={mode}
          activePersona={activePersona}
          onSelectPrompt={(text) => handleSendMessage({ text })}
        />

        {/* Message Stream */}
        <MessageList
          messages={messages}
          isTyping={isTyping}
          typingEntity={mode === 'ai' ? activePersona : activeContact}
          onReactMessage={handleReactMessage}
          mode={mode}
        />

        {/* Message Composer */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
          disabled={false}
        />
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentTheme={theme}
        setTheme={setTheme}
        onClearAllData={handleClearAllData}
        onExportAllData={handleExportChat}
      />
    </div>
  );
}
