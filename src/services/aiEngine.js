// Free Smart Chatbot Engine with optional Google Gemini / Hugging Face API integration

export const AI_PERSONAS = [
  {
    id: 'nova',
    name: 'Nova AI',
    role: 'General Assistant',
    badge: 'Standard AI',
    avatar: '✨',
    color: 'from-blue-500 to-indigo-600',
    description: 'Versatile AI assistant for answers, explanations, ideas, and daily tasks.',
    greeting: "Hello! I'm Nova, your AI assistant. How can I help you today?"
  },
  {
    id: 'atlas',
    name: 'Atlas Code',
    role: 'Senior Developer',
    badge: 'Code Expert',
    avatar: '⚡',
    color: 'from-violet-500 to-purple-600',
    description: 'Specialized in web development, debugging, algorithms, and code architecture.',
    greeting: "Hey dev! I'm Atlas. Ready to solve coding bugs, write clean React code, or discuss system architecture!"
  },
  {
    id: 'luna',
    name: 'Luna Creative',
    role: 'Content & Copywriter',
    badge: 'Creative AI',
    avatar: '🎨',
    color: 'from-pink-500 to-rose-600',
    description: 'Expert in creative writing, marketing copy, brainstorming, and storytelling.',
    greeting: "Greetings! I'm Luna. Let's create inspiring stories, catchy headlines, or engaging copy together."
  },
  {
    id: 'echo',
    name: 'Echo Support',
    role: 'Customer Success',
    badge: 'Support Bot',
    avatar: '🛠️',
    color: 'from-emerald-500 to-teal-600',
    description: 'Focused on product support, feature guides, troubleshooting, and FAQs.',
    greeting: "Welcome! I'm Echo, your product guide. Ask me any question about features, pricing, or setup."
  }
];

class AIEngine {
  constructor() {
    this.apiKey = localStorage.getItem('omni_chat_gemini_key') || '';
  }

  setApiKey(key) {
    this.apiKey = key;
    localStorage.setItem('omni_chat_gemini_key', key);
  }

  getApiKey() {
    return this.apiKey;
  }

  async generateResponse({ message, personaId, history = [], onChunk }) {
    const persona = AI_PERSONAS.find(p => p.id === personaId) || AI_PERSONAS[0];

    // If Gemini API Key is configured, try calling official Gemini API
    if (this.apiKey && this.apiKey.trim().length > 5) {
      try {
        const fullResponse = await this.callGeminiAPI(message, persona, history);
        if (onChunk) {
          await this.simulateStream(fullResponse, onChunk);
        }
        return fullResponse;
      } catch (err) {
        console.warn('Gemini API call failed, falling back to built-in smart AI engine:', err);
      }
    }

    // Built-in Smart AI Engine (100% Free, Offline-capable, zero config)
    const fullResponse = this.generateSmartLocalResponse(message, persona, history);
    if (onChunk) {
      await this.simulateStream(fullResponse, onChunk);
    }
    return fullResponse;
  }

  async simulateStream(text, onChunk) {
    const words = text.split(' ');
    let accumulated = '';
    for (let i = 0; i < words.length; i++) {
      accumulated += (i === 0 ? '' : ' ') + words[i];
      onChunk(accumulated);
      // Fast realistic typing delay
      await new Promise(resolve => setTimeout(resolve, Math.random() * 25 + 15));
    }
  }

  async callGeminiAPI(prompt, persona, history) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey.trim()}`;
    
    // Format conversation history for Gemini API
    const contents = [];
    contents.push({
      role: 'user',
      parts: [{ text: `System instruction: You are ${persona.name}, a ${persona.role}. ${persona.description} Be helpful, concise, friendly, and output clean Markdown.` }]
    });
    contents.push({
      role: 'model',
      parts: [{ text: `Understood! I am ${persona.name}, ready to assist.` }]
    });

    history.slice(-6).forEach(msg => {
      contents.push({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    });

    contents.push({
      role: 'user',
      parts: [{ text: prompt }]
    });

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents })
    });

    if (!response.ok) {
      throw new Error(`Gemini API HTTP Error ${response.status}`);
    }

    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "I processed your request successfully!";
  }

  generateSmartLocalResponse(input, persona, history) {
    const query = input.toLowerCase().trim();

    // Persona-specific customization
    if (persona.id === 'atlas') { // Code Expert
      if (query.includes('react') || query.includes('component') || query.includes('state') || query.includes('hook')) {
        return `Here is how you can build clean stateful components in **React** using Hooks:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

export function SmartCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(\`Count updated to \${count}\`);
  }, [count]);

  return (
    <div className="p-4 border rounded-xl bg-slate-900 text-white">
      <h3 className="text-xl font-bold">Counter: {count}</h3>
      <div className="flex gap-2 mt-3">
        <button 
          onClick={() => setCount(c => c + 1)}
          className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
        >
          Increment +1
        </button>
        <button 
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
\`\`\`

### 💡 Key Takeaways:
1. **\`useState\`** manages reactive state locally.
2. **\`useEffect\`** executes side-effects when dependencies change.
3. Keep state immutable by using state updater functions!`;
      }

      if (query.includes('css') || query.includes('flex') || query.includes('grid') || query.includes('style')) {
        return `Here is a modern CSS Glassmorphism card template:

\`\`\`css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(99, 102, 241, 0.4);
}
\`\`\`

You can apply this to any container for an instant high-end frosted glass finish!`;
      }
    }

    if (persona.id === 'luna') { // Creative Writer
      if (query.includes('story') || query.includes('write') || query.includes('poem') || query.includes('idea')) {
        return `✨ *Here is a creative concept crafted specially for you:*

> **"The Neon Whispers of Cyber City"**
> 
> Beneath the rain-glistening glass towers of Aethelgard, the AI sentinels pulsed with azure luminescence. Nova wasn't just a program; she was the city's heartbeat—learning from human emotions and converting every heartbeat into harmonic light.

### 🌟 Creative Hooks to Explore:
* **The Twist:** What happens when an AI learns to feel empathy before its human creator?
* **The Aesthetic:** Holographic rain, dark synthwave ambient scores, and metallic reflections.
* **The Goal:** A alliance between human dreamers and synthetic minds!`;
      }
    }

    if (persona.id === 'echo') { // Product Support
      if (query.includes('human') || query.includes('agent') || query.includes('support') || query.includes('contact')) {
        return `You can easily connect with a live Human Support Agent! 💬

Simply click the **"Switch to Human Chat"** toggle in the top bar or sidebar. Our support team members (Alex, Sarah, and Marcus) are online and ready to assist you directly!`;
      }

      if (query.includes('feature') || query.includes('how to') || query.includes('help')) {
        return `Here is a quick overview of what you can do in **OmniChat**:

1. **Dual Chat Engine**: Switch anytime between **AI Chatbot Mode** and **Live Human Contacts Mode**.
2. **Voice Control**: Click the microphone 🎙️ icon to speak your message, or hit the speaker 🔊 icon to hear messages read aloud!
3. **Themes & Customization**: Change color themes (Dark Glass, Cyberpunk, Aurora) in Settings ⚙️.
4. **Chat History**: Save, search, and export your entire chat log as JSON or Plain Text!`;
      }
    }

    // General Smart Conversations
    if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('greetings')) {
      return `Hello there! 👋 It's fantastic to connect with you. 

I'm **${persona.name}** (${persona.role}). How can I assist you with your project, questions, or ideas today?`;
    }

    if (query.includes('who are you') || query.includes('what can you do') || query.includes('capabilities')) {
      return `I am **${persona.name}**, your ${persona.badge}. 

Here is a quick summary of what I can help you with:
- 🤖 **Answering Questions**: Technical, general knowledge, or creative topics.
- 💻 **Code & Tech**: Writing React, CSS, JavaScript, debugging, or code review.
- 📝 **Writing & Editing**: Drafting emails, summaries, stories, or documentation.
- ⚡ **Real-time Interaction**: Voice input/output and instant smart responses!`;
    }

    if (query.includes('thank')) {
      return `You're very welcome! 😊 I'm always here whenever you need assistance or want to chat. Is there anything else I can help you with?`;
    }

    // Contextual Dynamic Answer Generator
    return `That's a great question about **"${input}"**!

Here is what you should know:

1. **Core Concept**: When dealing with ${input.length > 15 ? 'this topic' : input}, it's helpful to break it down into modular steps for maximum efficiency.
2. **Best Practices**:
   - Keep interactions structured and clear.
   - Use the built-in **Human Chat** mode if you need human intervention or personalized customer support.
   - Leverage voice controls for fast hands-free communication.

Is there a specific detail or code example regarding this that you'd like me to expand on?`;
  }
}

export const aiEngine = new AIEngine();
