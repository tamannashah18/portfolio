import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, NeonButton } from '../../shared';
import { Send, Mail, BookOpen, FileText, CheckCircle, ExternalLink, Globe, MapPin, Rocket } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const SOCIAL_LINKS = [
  { icon: Mail, label: 'Email', href: 'mailto:tamanna@example.com', color: '#6E44FF' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/tamanna-shah', color: '#00E5FF' },
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/tamanna-shah', color: '#FF6EC7' },
  { icon: BookOpen, label: 'Google Scholar', href: '#', color: '#4285F4' },
  { icon: FileText, label: 'Download Resume', href: '/resume.pdf', color: '#FFD93D' },
];


export default function BuildTheFuture() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [launching, setLaunching] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLaunching(true);
    setTimeout(() => {
      setLaunching(false);
      setSent(true);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy overflow-hidden star-bg">
      {/* Stars background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() > 0.8 ? 2 : 1,
              height: Math.random() > 0.8 ? 2 : 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animation: `livePulse ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Let's Collaborate"
          title="Let's Build The Future"
          subtitle="Open to research collaborations, engineering roles, and exciting opportunities."
          accent="cyan"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-8 border border-white/5"
          >
            <div className="font-mono text-xs text-electric-cyan tracking-widest uppercase mb-6">
              ◈ Send a Message
            </div>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: 2, duration: 0.5 }}
                    className="flex justify-center mb-4 text-electric-cyan"
                  >
                    <Rocket className="w-16 h-16" />
                  </motion.div>
                  <div className="font-display text-xl font-bold text-white mb-2">Message Launched!</div>
                  <div className="font-body text-sm text-white/50">I'll get back to you soon. Let's build something great.</div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                  {[
                    { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Elon Musk' },
                    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'elon@tesla.com' },
                  ].map(field => (
                    <div key={field.id}>
                      <label className="font-mono text-xs text-white/40 tracking-widest uppercase block mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.id]}
                        onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                        required
                        className="w-full glass rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/20
                          border border-white/10 focus:border-neon-purple/50 focus:outline-none
                          transition-all duration-300 bg-transparent"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="font-mono text-xs text-white/40 tracking-widest uppercase block mb-2">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about an exciting opportunity, research idea, or project..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      required
                      className="w-full glass rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/20
                        border border-white/10 focus:border-neon-purple/50 focus:outline-none
                        transition-all duration-300 bg-transparent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={launching}
                    className="w-full py-4 rounded-xl font-display font-semibold text-sm text-white
                      flex items-center justify-center gap-3 transition-all duration-300 group overflow-hidden relative"
                    style={{ background: 'linear-gradient(135deg, #6E44FF, #00E5FF)' }}
                  >
                    <AnimatePresence mode="wait">
                      {launching ? (
                        <motion.div
                          key="rocket"
                          initial={{ y: 30, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -30, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <motion.span
                            animate={{ y: [0, -4, 0] }}
                            transition={{ repeat: Infinity, duration: 0.5 }}
                            className="inline-block text-white"
                          >
                            <Rocket size={16} />
                          </motion.span>
                          Launching...
                        </motion.div>
                      ) : (
                        <motion.div key="send" className="flex items-center gap-2">
                          <Send size={16} />
                          Send Message
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Social + Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Quick info */}
            <div className="glass rounded-3xl p-6 border border-white/5">
              <div className="font-mono text-xs text-electric-cyan tracking-widest uppercase mb-4">◈ Quick Info</div>
              <div className="space-y-3">
                {[
                  { label: 'Location', val: 'Surat, Gujarat, India' },
                  { label: 'Status', val: <span className="flex items-center gap-2 justify-end"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />Open to opportunities</span> },
                  { label: 'Availability', val: 'Research · Internships · Full-time' },
                  { label: 'Interests', val: 'AI Research · Product Engineering · MS/PhD' },
                ].map(({ label, val }) => (
                  <div key={label} className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-white/30 uppercase tracking-widest flex-shrink-0">{label}</span>
                    <span className="font-body text-sm text-white/70 text-right">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="glass rounded-3xl p-6 border border-white/5">
              <div className="font-mono text-xs text-electric-cyan tracking-widest uppercase mb-4">◈ Find Me Online</div>
              <div className="space-y-3">
                {SOCIAL_LINKS.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <span className="font-mono text-sm text-white/70 group-hover:text-white transition-colors">{label}</span>
                    <span className="ml-auto font-mono text-xs text-white/20 group-hover:text-white/50 transition-colors">→</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
