import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Image as ImageIcon, 
  X, 
  Paperclip, 
  Smile,
  Sparkles
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { sounds } from '../services/soundEffects';

export default function ChatInput({
  onSendMessage,
  isTyping,
  disabled
}) {
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [attachedImage, setAttachedImage] = useState(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  const handleSend = () => {
    if ((!text.trim() && !attachedImage) || isTyping || disabled) return;
    
    onSendMessage({
      text: text.trim(),
      image: attachedImage
    });

    sounds.playSend();
    setText('');
    setAttachedImage(null);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      sounds.playSwitch();
      speechService.startListening(
        (transcript, isFinal) => {
          setText(transcript);
          if (isFinal) {
            setIsListening(false);
          }
        },
        (error) => {
          console.warn('Speech error:', error);
          setIsListening(false);
        },
        () => setIsListening(false)
      );
    }
  };

  const handleSimulatedImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAttachedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-color)]">
      {/* Attached Image Preview */}
      {attachedImage && (
        <div className="mb-2 relative inline-block animate-pop">
          <img
            src={attachedImage}
            alt="Preview"
            className="w-20 h-20 object-cover rounded-xl border border-sky-400/50 shadow-lg shadow-sky-500/20"
          />
          <button
            onClick={() => setAttachedImage(null)}
            className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-rose-600 text-white hover:bg-rose-500 shadow-md shadow-rose-600/30"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      <div className="relative flex items-end gap-2 bg-[var(--bg-main)] p-2 rounded-2xl border border-[var(--border-color)] focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/20 transition-all shadow-inner">
        {/* Attachment Upload Button */}
        <label className="p-2 rounded-xl text-[var(--text-muted)] hover:text-sky-300 hover:bg-sky-500/15 cursor-pointer transition-colors flex-shrink-0">
          <ImageIcon className="w-5 h-5 text-sky-400" />
          <input
            type="file"
            accept="image/*"
            onChange={handleSimulatedImageUpload}
            className="hidden"
          />
        </label>

        {/* Speech Dictation Button */}
        <button
          type="button"
          onClick={toggleVoiceInput}
          title={isListening ? "Stop listening" : "Speak to type"}
          className={`p-2 rounded-xl transition-all flex-shrink-0 ${
            isListening 
              ? 'bg-rose-600 text-white animate-pulse shadow-lg shadow-rose-600/40 ring-2 ring-rose-400' 
              : 'text-[var(--text-muted)] hover:text-sky-300 hover:bg-sky-500/15'
          }`}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-sky-400" />}
        </button>

        {/* Text Input Area */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening to your voice..." : "Type a message... (Press Enter to send)"}
          rows={1}
          disabled={disabled}
          className="flex-1 bg-transparent border-none focus:outline-none resize-none text-xs sm:text-sm text-[var(--text-main)] placeholder-sky-300/40 py-2 min-h-[40px] max-h-[120px]"
        />

        {/* Send Button with Sky Blue to Scarlet Red Accent */}
        <button
          onClick={handleSend}
          disabled={(!text.trim() && !attachedImage) || isTyping || disabled}
          className={`p-2.5 rounded-xl gradient-btn flex items-center justify-center flex-shrink-0 transition-all ${
            (!text.trim() && !attachedImage) || isTyping || disabled 
              ? 'opacity-40 cursor-not-allowed shadow-none' 
              : 'opacity-100 shadow-md hover:scale-105 active:scale-95'
          }`}
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>

      {isListening && (
        <div className="mt-1 text-[11px] text-rose-400 font-semibold flex items-center gap-1.5 animate-pulse px-1">
          <span className="w-2 h-2 rounded-full bg-rose-500 shadow-sm shadow-rose-500" />
          Listening... Speak clearly into your microphone
        </div>
      )}
    </div>
  );
}
