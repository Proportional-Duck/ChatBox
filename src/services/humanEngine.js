// Human Contact Directory & Simulated Live Human Agent Service

export const HUMAN_CONTACTS = [
  {
    id: 'alex',
    name: 'Alex Rivera',
    role: 'Customer Success Lead',
    avatar: '👨‍💼',
    status: 'online',
    statusText: 'Online • Responds instantly',
    bio: 'Dedicated to helping users get the most out of our platform.',
    greeting: "Hi there! I'm Alex from Customer Success. How can I help you today?"
  },
  {
    id: 'sarah',
    name: 'Sarah Chen',
    role: 'Senior UI/UX Designer',
    avatar: '👩‍🎨',
    status: 'online',
    statusText: 'Online • Active in Design System',
    bio: 'Crafting pixel-perfect user experiences and glassmorphic designs.',
    greeting: "Hey! Sarah here from Design. Got questions about UI components or layouts?"
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Lead Fullstack Engineer',
    avatar: '👨‍💻',
    status: 'away',
    statusText: 'Away • Reviewing Pull Requests',
    bio: 'React, Node.js, and API architecture enthusiast.',
    greeting: "Hey! Marcus here. I was just looking over some PRs. What tech challenge are we tackling?"
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Product Manager',
    avatar: '👩‍💼',
    status: 'online',
    statusText: 'Online • Planning Q3 Roadmap',
    bio: 'Building product features based on community feedback.',
    greeting: "Hello! Elena here. We love hearing feedback and feature requests!"
  }
];

class HumanEngine {
  async generateHumanReply({ message, contactId, onChunk }) {
    const contact = HUMAN_CONTACTS.find(c => c.id === contactId) || HUMAN_CONTACTS[0];
    const replyText = this.getSimulatedHumanReply(message, contact);
    
    // Simulate typing delay before starting
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

    // Stream out words with human typing cadence
    const words = replyText.split(' ');
    let current = '';
    for (let i = 0; i < words.length; i++) {
      current += (i === 0 ? '' : ' ') + words[i];
      if (onChunk) onChunk(current);
      await new Promise(r => setTimeout(r, 35 + Math.random() * 35));
    }
    return replyText;
  }

  getSimulatedHumanReply(input, contact) {
    const q = input.toLowerCase();

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return `Hey! Good to meet you. I'm ${contact.name}. How's your day going? What can I help you with right now?`;
    }

    if (q.includes('pricing') || q.includes('cost') || q.includes('free') || q.includes('plan')) {
      return `Great news! OmniChat is 100% free and open-source for personal and commercial projects. You get full access to both AI personas and human team collaboration features out of the box!`;
    }

    if (q.includes('ai') || q.includes('bot') || q.includes('difference')) {
      return `Haha yes! I'm a real human team member 😊. While our AI chatbots (Nova, Atlas, etc.) are great for instant code generation and 24/7 answers, our human support team is here when you need personalized assistance or complex project consultation!`;
    }

    if (q.includes('bug') || q.includes('issue') || q.includes('problem') || q.includes('error')) {
      return `Thanks for flagging that! I've logged this directly with our engineering squad. Could you tell me a bit more about what steps led to this issue so we can reproduce it?`;
    }

    if (q.includes('thank')) {
      return `Anytime! Happy to help. Feel free to ping me here whenever you have more questions. Have a great day! 🎉`;
    }

    // Realistic natural human responses
    const generalReplies = [
      `That's a really interesting point regarding "${input}". Let me double-check with our team right away to ensure we give you the best guidance!`,
      `Got it! I completely agree. Let's work together to make sure everything works smoothly for your setup.`,
      `Thanks for sharing that! "${input}" makes total sense. Is there anything specific you'd like me to assist you with on this?`,
      `Awesome! I've made a note of that. Is there anything else I can clarify or assist with?`
    ];

    return generalReplies[Math.floor(Math.random() * generalReplies.length)];
  }
}

export const humanEngine = new HumanEngine();
