import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKonami } from '../shared';
import { X, Terminal, Code, GitCommit, Coffee, Lock, Brain, Bug, Bot } from 'lucide-react';

// ─── Konami Developer Mode ────────────────────────────────────────
function DeveloperMode({ onClose }) {
  const HIDDEN_STATS = [
    { label: 'Lines of Code Written', val: '50,000+', icon: Code, color: '#6E44FF' },
    { label: 'GitHub Commits', val: '1,200+', icon: GitCommit, color: '#00E5FF' },
    { label: 'Coffee Consumed', val: '∞ cups', icon: Coffee, color: '#FFD93D' },
    { label: 'Stack Overflow Visits', val: 'Classified', icon: Lock, color: '#FF6EC7' },
    { label: 'Models Trained', val: '47+', icon: Brain, color: '#00E5FF' },
    { label: 'Bugs Squashed', val: '2,500+', icon: Bug, color: '#22c55e' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[900] flex items-center justify-center p-6"
      style={{ background: 'rgba(13,13,13,0.97)', backdropFilter: 'blur(30px)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="glass-strong rounded-3xl p-8 max-w-2xl w-full border border-neon-purple/30 relative"
      >
        <button onClick={onClose} className="absolute top-5 right-5 text-white/40 hover:text-white">
          <X size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-neon-purple/20 flex items-center justify-center">
            <Terminal size={18} className="text-neon-purple" />
          </div>
          <div>
            <div className="font-display font-bold text-white">Developer Mode Unlocked</div>
            <div className="font-mono text-xs text-neon-purple">↑↑↓↓←→←→BA — Nice moves</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          {HIDDEN_STATS.map(({ label, val, icon: Icon, color }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-4 text-center flex flex-col items-center justify-center"
            >
              <div className="mb-2 p-2 rounded-xl bg-white/5" style={{ color }}>
                <Icon size={20} />
              </div>
              <div className="font-display font-bold text-electric-cyan text-lg">{val}</div>
              <div className="font-mono text-xs text-white/40 mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Terminal easter egg */}
        <div className="glass rounded-2xl p-4 font-mono text-xs">
          <div className="text-electric-cyan mb-1">$ whoami</div>
          <div className="text-white/60 mb-3">tamanna_shah — ai_researcher, builder, gold_medalist, patent_holder</div>
          <div className="text-electric-cyan mb-1">$ cat mission.txt</div>
          <div className="text-white/60">Building intelligent systems that solve real-world problems. One commit at a time.</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── TARA Chat ────────────────────────────────────────────────────
const TARA_RESPONSES = {
  default: "Hi! I'm TARA — Tamanna AI Research Assistant. Ask me anything about Tamanna's projects, research, skills, or experience!",
  hello: "Hey there! I'm TARA. How can I help you learn about Tamanna today?",
  scribe: "Scribe-Right is Tamanna's flagship project — an AI-powered handwriting recognition and neuromuscular rehabilitation system. It uses CRNN architecture, OCR, and NLP. It's patent-backed and SSIP-funded!",
  swift: "Swift Deploy is a cloud-agnostic deployment platform supporting Netlify, Vercel, Render, Railway, Cloudflare Pages, and GitHub Pages — all with automatic framework detection!",
  iit: "Tamanna has worked with IIT Bombay's e-Yantra lab twice! First as a Software Development Intern (2024) building Draft Ease, and currently as a Junior Technical Assistant Developer. Pretty impressive, right?",
  patent: "Tamanna holds 2 granted Design Patents (443715-001 and 476098-001) and has filed a Utility Patent (202521096817) for the Scribe-Right AI system. Innovation sealed!",
  research: "Tamanna has published research with Springer Nature on IoT in Healthcare, a CDN performance analysis paper, and authored a technical book on Git & GitHub. Published author at 22!",
  gold: "Tamanna is a University Gold Medalist with a 9.04/10 CGPA from VNSG University! Highest academic honor in the B.Sc. IT program.",
  production: "Tamanna has deployed real production websites — karshanghela.co.in and jdexport.co.in are live right now! She doesn't just build demos — she ships.",
  skills: "Tamanna's skill stack spans Python, TensorFlow, PyTorch, OpenCV, React, Next.js, Laravel, C#, .NET, Docker, and more — all orbiting around her core: Artificial Intelligence.",
  contact: "You can reach Tamanna via email, LinkedIn, or GitHub — all linked in the Contact section below. She's open to research collaborations, internships, and full-time roles!",
};

function getResponse(input) {
  const l = input.toLowerCase();
  if (l.includes('scribe') || l.includes('handwrit') || l.includes('ocr')) return TARA_RESPONSES.scribe;
  if (l.includes('swift') || l.includes('deploy')) return TARA_RESPONSES.swift;
  if (l.includes('iit') || l.includes('eyantra') || l.includes('bombay')) return TARA_RESPONSES.iit;
  if (l.includes('patent')) return TARA_RESPONSES.patent;
  if (l.includes('research') || l.includes('paper') || l.includes('publish')) return TARA_RESPONSES.research;
  if (l.includes('gold') || l.includes('cgpa') || l.includes('medal')) return TARA_RESPONSES.gold;
  if (l.includes('produc') || l.includes('client') || l.includes('live')) return TARA_RESPONSES.production;
  if (l.includes('skill') || l.includes('python') || l.includes('tech')) return TARA_RESPONSES.skills;
  if (l.includes('contact') || l.includes('hire') || l.includes('email')) return TARA_RESPONSES.contact;
  if (l.includes('hello') || l.includes('hi') || l.includes('hey')) return TARA_RESPONSES.hello;
  return "Hmm, I'm not sure about that! Try asking about Tamanna's projects, research, patents, IIT experience, or skills. I know a lot!";
}

function TaraChat({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'tara', text: TARA_RESPONSES.default }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    const taraMsg = { role: 'tara', text: getResponse(input) };
    setMessages(m => [...m, userMsg, taraMsg]);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed bottom-24 right-6 z-[800] w-80 glass-strong rounded-3xl border border-neon-purple/30 overflow-hidden shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/5">
        <div className="w-8 h-8 rounded-xl bg-neon-purple/20 flex items-center justify-center">
          <Bot size={16} className="text-neon-purple" />
        </div>
        <div>
          <div className="font-display font-bold text-white text-sm">TARA</div>
          <div className="font-mono text-xs text-neon-purple">Tamanna AI Research Assistant</div>
        </div>
        <button onClick={onClose} className="ml-auto text-white/40 hover:text-white"><X size={16} /></button>
      </div>

      {/* Messages */}
      <div className="h-64 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3 py-2 font-body text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-neon-purple/20 text-white border border-neon-purple/20'
                  : 'bg-white/5 text-white/80 border border-white/10'
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/5 flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask TARA anything..."
          className="flex-1 bg-transparent font-mono text-xs text-white placeholder-white/20 focus:outline-none px-2"
        />
        <button onClick={send} className="w-8 h-8 rounded-xl bg-neon-purple/20 flex items-center justify-center text-neon-purple hover:bg-neon-purple/40 transition-colors">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
        </button>
      </div>
    </motion.div>
  );
}

// ─── Easter Egg Manager ───────────────────────────────────────────
export default function EasterEggs() {
  const [devMode, setDevMode] = useState(false);
  const [taraOpen, setTaraOpen] = useState(false);

  useKonami(() => setDevMode(true));

  return (
    <>
      {/* TARA floating button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3 }}
        onClick={() => setTaraOpen(t => !t)}
        className="fixed bottom-6 right-6 z-[800] w-14 h-14 rounded-2xl glass-strong border border-neon-purple/30
          flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Chat with TARA"
      >
        <Bot size={24} className="text-neon-purple" />
      </motion.button>

      <AnimatePresence>
        {taraOpen && <TaraChat onClose={() => setTaraOpen(false)} />}
        {devMode && <DeveloperMode onClose={() => setDevMode(false)} />}
      </AnimatePresence>
    </>
  );
}
