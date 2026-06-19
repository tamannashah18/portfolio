import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, MapPin, Brain, Zap, Rocket, Lightbulb } from 'lucide-react';
import { SectionTitle } from '../../shared';
import { researchInterests } from '../../../data/skills';

const IDENTITY_PILLARS = [
  {
    icon: Brain,
    label: 'Researcher',
    desc: 'Published AI & IoT research with Springer Nature. Exploring intelligent systems and human-AI interaction.',
    color: '#6E44FF',
  },
  {
    icon: Zap,
    label: 'Builder',
    desc: 'Production apps, real clients, live systems. Code that ships and works under real-world conditions.',
    color: '#00E5FF',
  },
  {
    icon: Rocket,
    label: 'Founder-Minded Engineer',
    desc: 'Product thinking combined with technical depth. Building for measurable, real-world impact.',
    color: '#FF6EC7',
  },
  {
    icon: Lightbulb,
    label: 'Innovator',
    desc: '3 patents backed by SSIP government funding. Turning research into protected intellectual property.',
    color: '#FFD93D',
  },
];

const STATS = [
  { val: '9.04', sub: '/10', label: 'CGPA',          color: '#FFD93D' },
  { val: 'Gold', sub: '',    label: 'University Medal', color: '#FFD93D' },
  { val: '3',    sub: '+',   label: 'Patents',         color: '#6E44FF' },
  { val: '3',    sub: '+',   label: 'Publications',    color: '#00E5FF' },
  { val: '4',    sub: '+',   label: 'Live Deployments',color: '#FF6EC7' },
  { val: '2',    sub: 'x',   label: 'IIT Bombay',      color: '#FFD93D' },
];

const LANGUAGES = [
  { lang: 'English',  level: 'C2',     code: 'EN' },
  { lang: 'German',   level: 'A2',     code: 'DE' },
  { lang: 'Hindi',    level: 'Native', code: 'HI' },
  { lang: 'Gujarati', level: 'Native', code: 'GU' },
];

export default function MissionControl() {
  return (
    <section id="about" className="relative py-36 bg-deep-black particle-bg overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionTitle
          label="// Mission Control"
          title="About The Researcher"
          subtitle="Not a résumé. A mission briefing."
          accent="purple"
        />

        {/* ── Two column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Left */}
          <div className="flex flex-col gap-5 min-w-0">

            {/* Profile */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="glass rounded-2xl p-6 neon-border"
            >
              {/* Avatar + name */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-base font-display font-bold flex-shrink-0 tracking-wide"
                  style={{ background: 'linear-gradient(135deg, #6E44FF, #00E5FF)' }}
                >
                  TS
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg font-bold text-white leading-tight">Tamanna Sagar Shah</div>
                  <div className="font-mono text-xs text-electric-cyan/70 tracking-wide mt-1">
                    AI Researcher · Engineer · Author
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5 text-white/35 text-xs font-mono">
                    <MapPin size={9} className="flex-shrink-0" />
                    <span>Surat, Gujarat, India</span>
                  </div>
                </div>
              </div>

              <p className="font-body text-sm text-white/60 leading-relaxed mb-5">
                I'm a researcher, engineer, and builder at the intersection of artificial intelligence
                and real-world impact. From Springer Nature publications to SSIP-funded patents, from
                IIT Bombay labs to live production deployments — I don't just study technology. I build with it.
              </p>

              {/* Languages */}
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map(({ lang, level, code }) => (
                  <span
                    key={code}
                    className="font-mono text-xs px-3 py-1 rounded-lg glass border border-white/10 text-white/50 flex items-center gap-1.5"
                  >
                    <span className="text-white/25 text-[10px] font-bold">{code}</span>
                    <span>{lang}</span>
                    <span className="text-electric-cyan/70">· {level}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="glass rounded-2xl p-6 border border-yellow-400/15"
            >
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap size={14} className="text-gold flex-shrink-0" />
                <span className="font-mono text-xs text-gold tracking-[0.25em] uppercase">Education</span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-display font-semibold text-white text-sm leading-snug">
                    Integrated M.Sc. Information Technology
                  </div>
                  <div className="font-mono text-xs text-white/40 mt-1">
                    Veer Narmad South Gujarat University · 2025–Present
                  </div>
                </div>

                <div className="h-px bg-white/8" />

                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold text-white text-sm leading-snug">
                      B.Sc. Information Technology
                    </div>
                    <div className="font-mono text-xs text-white/40 mt-1">VNSG University · 2022–2025</div>
                    <div className="flex items-center gap-2 mt-2.5">
                      <Award size={12} className="text-gold flex-shrink-0" />
                      <span className="font-mono text-xs text-gold">University Gold Medalist</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-display text-3xl font-bold text-gold leading-none">9.04</div>
                    <div className="font-mono text-xs text-white/35 mt-1">CGPA / 10</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-5 min-w-0">

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              {STATS.map(({ val, sub, label, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="glass rounded-xl p-4 text-center border border-white/5 hover:border-white/15 transition-all duration-300"
                >
                  <div className="font-display font-bold text-xl leading-none" style={{ color }}>
                    {val}<span className="text-sm font-semibold opacity-70">{sub}</span>
                  </div>
                  <div className="font-mono text-[10px] text-white/35 mt-1.5 tracking-wide leading-tight">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Research Interests */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="font-mono text-xs text-electric-cyan tracking-[0.25em] uppercase mb-4">
                Research Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {researchInterests.map((interest, i) => {
                  const palettes = [
                    { bg: 'rgba(110,68,255,0.12)', border: 'rgba(110,68,255,0.25)', text: '#9B7FFF' },
                    { bg: 'rgba(0,229,255,0.10)',  border: 'rgba(0,229,255,0.22)',  text: '#33EAFF' },
                    { bg: 'rgba(255,110,199,0.10)',border: 'rgba(255,110,199,0.22)',text: '#FF9DDB' },
                  ];
                  const p = palettes[i % 3];
                  return (
                    <motion.span
                      key={interest}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.035 }}
                      className="font-mono text-xs px-3 py-1.5 rounded-full cursor-default transition-all duration-200 hover:scale-105"
                      style={{ background: p.bg, border: `1px solid ${p.border}`, color: p.text }}
                    >
                      {interest}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Identity Pillars ── */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IDENTITY_PILLARS.map(({ icon: Icon, label, desc, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-2xl p-5 group cursor-default transition-all duration-300 relative overflow-hidden"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon size={15} style={{ color }} />
              </div>
              <div className="font-display font-bold text-sm mb-2 leading-tight" style={{ color }}>{label}</div>
              <div className="font-body text-xs text-white/45 leading-relaxed">{desc}</div>
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: `inset 0 0 24px ${color}12, 0 0 24px ${color}18` }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
