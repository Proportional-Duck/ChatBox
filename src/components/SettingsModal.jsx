import React, { useState } from 'react';
import { 
  X, 
  Key, 
  Volume2, 
  Sliders, 
  Palette, 
  Download, 
  Trash2, 
  Check, 
  Sparkles, 
  ShieldAlert,
  Bot
} from 'lucide-react';
import { aiEngine } from '../services/aiEngine';
import { speechService } from '../services/speechService';
import { sounds } from '../services/soundEffects';

export default function SettingsModal({
  isOpen,
  onClose,
  currentTheme,
  setTheme,
  onClearAllData,
  onExportAllData
}) {
  const [apiKey, setApiKey] = useState(aiEngine.getApiKey());
  const [savedKeySuccess, setSavedKeySuccess] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(sounds.enabled);
  const [voiceRate, setVoiceRate] = useState(speechService.voiceRate);
  const [voicePitch, setVoicePitch] = useState(speechService.voicePitch);

  if (!isOpen) return null;

  const handleSaveApiKey = () => {
    aiEngine.setApiKey(apiKey);
    setSavedKeySuccess(true);
    sounds.playSend();
    setTimeout(() => setSavedKeySuccess(false), 2500);
  };

  const handleSoundToggle = (enabled) => {
    setSoundEnabled(enabled);
    sounds.enabled = enabled;
    if (enabled) sounds.playSwitch();
  };

  const handleRateChange = (val) => {
    const r = parseFloat(val);
    setVoiceRate(r);
    speechService.voiceRate = r;
  };

  const handlePitchChange = (val) => {
    const p = parseFloat(val);
    setVoicePitch(p);
    speechService.voicePitch = p;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-pop">
      <div className="w-full max-w-lg bg-[var(--sidebar-bg)] border border-[var(--border-color)] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-400 flex items-center justify-center font-bold">
              ⚙️
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[var(--text-main)]">Preferences & Config</h3>
              <p className="text-xs text-[var(--text-muted)]">Sky Blue, Cloud Mist, & Scarlet Accent settings</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[var(--text-muted)] hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Section 1: Free AI & API Key */}
          <div className="space-y-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Key className="w-4 h-4 text-sky-400" />
                Google Gemini API Key (Optional)
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-sky-500/15 text-sky-300 border border-sky-400/30 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Free Engine Active
              </span>
            </div>

            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              OmniChat works 100% free offline with its built-in smart chatbot. You can optionally add a free Google Gemini API key to upgrade responses.
            </p>

            <div className="flex items-center gap-2">
              <input
                type="password"
                placeholder="AIzaSy... (Leave empty to use built-in engine)"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-main)] focus:outline-none focus:border-sky-400 font-mono"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 text-xs font-bold rounded-xl gradient-btn flex items-center gap-1 flex-shrink-0"
              >
                {savedKeySuccess ? <Check className="w-4 h-4 text-white" /> : 'Save'}
              </button>
            </div>
            {savedKeySuccess && (
              <p className="text-[11px] text-sky-400 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Saved successfully!
              </p>
            )}
          </div>

          {/* Section 2: Visual Themes */}
          <div className="space-y-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-rose-400" />
              Application Color Theme
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setTheme('dark')}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  currentTheme === 'dark'
                    ? 'border-sky-400 bg-sky-500/20 text-white font-bold ring-1 ring-sky-400/50'
                    : 'border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-muted)] hover:border-sky-500/30'
                }`}
              >
                <div className="w-full h-3 rounded bg-gradient-to-r from-sky-500 to-sky-400 mb-1 flex items-center justify-end px-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                </div>
                <span className="text-xs">Sky Cloud (Night)</span>
              </button>

              <button
                onClick={() => setTheme('light')}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  currentTheme === 'light'
                    ? 'border-sky-400 bg-sky-500/20 text-white font-bold ring-1 ring-sky-400/50'
                    : 'border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-muted)] hover:border-sky-500/30'
                }`}
              >
                <div className="w-full h-3 rounded bg-gradient-to-r from-sky-300 via-sky-200 to-white mb-1" />
                <span className="text-xs">Cloud Day (Airy)</span>
              </button>

              <button
                onClick={() => setTheme('cyberpunk')}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  currentTheme === 'cyberpunk'
                    ? 'border-rose-500 bg-rose-500/20 text-white font-bold ring-1 ring-rose-500/50'
                    : 'border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-muted)] hover:border-rose-500/30'
                }`}
              >
                <div className="w-full h-3 rounded bg-gradient-to-r from-sky-400 via-rose-500 to-red-600 mb-1" />
                <span className="text-xs">Scarlet Dusk</span>
              </button>
            </div>
          </div>

          {/* Section 3: Voice & Audio Controls */}
          <div className="space-y-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-sky-400" />
                Audio & Voice Playback
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => handleSoundToggle(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-sky-500" />
              </label>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Voice Speech Speed ({voiceRate}x)</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={voiceRate}
                onChange={(e) => handleRateChange(e.target.value)}
                className="w-full accent-sky-500"
              />
            </div>
          </div>

          {/* Section 4: Data Management */}
          <div className="space-y-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
            <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
              <Download className="w-4 h-4 text-sky-400" />
              Data & Storage
            </span>

            <div className="flex gap-2">
              <button
                onClick={onExportAllData}
                className="flex-1 py-2 px-3 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-200 border border-sky-500/20 hover:border-sky-500/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-sky-400" />
                Export Chat Logs
              </button>

              <button
                onClick={onClearAllData}
                className="py-2 px-3 text-xs font-semibold rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 transition-colors flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                Clear All Data
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border-color)] bg-slate-950/60 text-center">
          <p className="text-[11px] text-[var(--text-muted)]">
            OmniChat • Sky Blue & Cloud Atmosphere with Scarlet Accents
          </p>
        </div>
      </div>
    </div>
  );
}
