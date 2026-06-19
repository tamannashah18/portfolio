import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { Lock, FileText, X, ExternalLink, Cpu, FileSignature, Settings } from 'lucide-react';

const ICON_MAP = {
  cpu: Cpu,
  'file-signature': FileSignature,
  settings: Settings,
};

const PATENTS = [
  {
    id: 'design-443715',
    number: '443715-001',
    type: 'Design Patent',
    status: 'Granted',
    statusColor: '#22c55e',
    title: 'Innovative Hardware Interface Design',
    description: 'A registered design patent protecting the unique visual and structural design elements of the Scribe-Right hardware interface, contributing to its distinctive aesthetic and functional identity.',
    project: 'Scribe-Right',
    year: '2024',
    color: '#6E44FF',
    icon: 'cpu',
  },
  {
    id: 'design-476098',
    number: '476098-001',
    type: 'Design Patent',
    status: 'Granted',
    statusColor: '#22c55e',
    title: 'Rehabilitation Device Design Innovation',
    description: 'A design patent covering the rehabilitation-focused device form factor that enables ergonomic use in neuromuscular therapy applications, balancing functionality with patient comfort.',
    project: 'Scribe-Right',
    year: '2024',
    color: '#00E5FF',
    icon: 'file-signature',
  },
  {
    id: 'utility-202521096817',
    number: '202521096817',
    type: 'Utility Patent',
    status: 'Filed',
    statusColor: '#FFD93D',
    title: 'AI-Powered Handwriting Recognition & Rehabilitation System',
    description: 'A utility patent application protecting the end-to-end method and apparatus for AI-driven handwriting analysis, CRNN-based recognition, and neuromuscular rehabilitation feedback — the core innovation of Scribe-Right.',
    project: 'Scribe-Right',
    year: '2025',
    color: '#FF6EC7',
    icon: 'settings',
  },
];

function PatentCapsule({ patent, index }) {
  const [open, setOpen] = useState(false);
  const { number, type, status, statusColor, title, description, project, year, color, icon } = patent;
  const IconComponent = ICON_MAP[icon] || FileText;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{ y: -8, scale: 1.02 }}
        onClick={() => setOpen(true)}
        className="glass rounded-3xl p-7 border cursor-pointer group transition-all duration-400 relative overflow-hidden text-center"
        style={{ borderColor: `${color}25` }}
      >
        {/* Top glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full"
          style={{ background: color, filter: 'blur(8px)' }}
        />

        {/* Icon */}
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300"
          style={{ background: `${color}15`, border: `2px solid ${color}30`, boxShadow: `0 0 30px ${color}20` }}
        >
          <IconComponent size={28} style={{ color }} />
        </div>

        {/* Type */}
        <div className="font-mono text-xs tracking-[0.3em] uppercase mb-2" style={{ color }}>
          {type}
        </div>

        {/* Number */}
        <div className="font-mono text-sm text-white/60 mb-3">#{number}</div>

        {/* Title */}
        <h3 className="font-display font-semibold text-white text-sm leading-snug mb-4 line-clamp-2">{title}</h3>

        {/* Status */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
          style={{ background: `${statusColor}15`, border: `1px solid ${statusColor}30` }}>
          <div className="w-2 h-2 rounded-full" style={{ background: statusColor }} />
          <span className="font-mono text-xs font-semibold" style={{ color: statusColor }}>{status}</span>
        </div>

        {/* Click hint */}
        <div className="font-mono text-xs text-white/20 group-hover:text-white/50 transition-colors flex items-center justify-center gap-1 mt-2">
          <Lock size={10} />
          Click to unlock details
        </div>

        {/* Hover glow */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
          style={{ boxShadow: `0 0 50px ${color}20, inset 0 0 30px ${color}05` }}
        />
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center p-6"
            style={{ background: 'rgba(13,13,13,0.92)', backdropFilter: 'blur(20px)' }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="glass rounded-3xl p-8 max-w-lg w-full border relative"
              style={{ borderColor: `${color}30` }}
            >
              <button onClick={() => setOpen(false)} className="absolute top-5 right-5 text-white/40 hover:text-white">
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${color}15`, border: `2px solid ${color}30` }}
                >
                  <IconComponent size={24} style={{ color }} />
                </div>
                <div className="font-mono text-xs tracking-widest uppercase mb-1" style={{ color }}>{type}</div>
                <div className="font-mono text-sm text-white/50 mb-1">#{number}</div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                  style={{ background: `${statusColor}15`, border: `1px solid ${statusColor}30` }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: statusColor }} />
                  <span className="font-mono text-xs font-semibold" style={{ color: statusColor }}>{status}</span>
                </div>
              </div>

              <h2 className="font-display text-lg font-bold text-white text-center mb-4">{title}</h2>
              <p className="font-body text-sm text-white/60 leading-relaxed mb-5">{description}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="glass rounded-xl p-3 text-center">
                  <div className="font-mono text-xs text-white/30 mb-1">Related Project</div>
                  <div className="font-display font-semibold text-sm" style={{ color }}>{project}</div>
                </div>
                <div className="glass rounded-xl p-3 text-center">
                  <div className="font-mono text-xs text-white/30 mb-1">Filed / Granted</div>
                  <div className="font-display font-semibold text-sm text-white">{year}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function InnovationVault() {
  return (
    <section id="patents" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-deep-black overflow-hidden">
      {/* Circuit bg */}
      <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none" />
      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(110,68,255,0.3) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Innovation Vault"
          title="Patents"
          subtitle="Ideas protected. Innovation secured."
          accent="purple"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {PATENTS.map((patent, i) => (
            <PatentCapsule key={patent.id} patent={patent} index={i} />
          ))}
        </div>

        {/* Footer badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-2xl border border-neon-purple/20">
            <Lock size={14} className="text-neon-purple" />
            <span className="font-mono text-xs text-white/50">
              2 Design Patents Granted · 1 Utility Patent Filed
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
