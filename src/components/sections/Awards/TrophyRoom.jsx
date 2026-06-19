import { motion } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { Award, Trophy, Mic, Coins, Star } from 'lucide-react';

const ICON_MAP = {
  award: Award,
  mic: Mic,
  trophy: Trophy,
  coins: Coins,
};

const AWARDS = [
  {
    id: 'gold-medal',
    title: 'University Gold Medalist',
    org: 'Veer Narmad South Gujarat University',
    year: '2025',
    icon: 'award',
    color: '#FFD93D',
    description: 'Awarded the University Gold Medal for achieving the highest academic performance in B.Sc. Information Technology — the most prestigious academic honor at VNSG University.',
    impact: 'Top of the entire B.Sc. IT cohort across all colleges under VNSG University.',
    category: 'Academic Excellence',
  },
  {
    id: 'best-presentation',
    title: 'Best Technical Presentation',
    org: 'e-Yantra Innovation Challenge · IIT Bombay',
    year: '2024',
    icon: 'mic',
    color: '#6E44FF',
    description: 'Recognized for outstanding technical communication in presenting AI-powered rehabilitation system Scribe-Right at the national-level e-Yantra Innovation Challenge.',
    impact: 'Out of hundreds of teams competing at the national level.',
    category: 'Innovation & Research',
  },
  {
    id: 'top-10',
    title: 'Top 10 Finalist',
    org: 'e-Yantra Innovation Challenge · IIT Bombay',
    year: '2024',
    icon: 'trophy',
    color: '#00E5FF',
    description: 'Reached the Top 10 in the prestigious e-Yantra Innovation Challenge — a national-level competition hosted by IIT Bombay attracting the brightest engineering minds across India.',
    impact: 'Competing among hundreds of teams from premier engineering institutions.',
    category: 'Innovation & Research',
  },
  {
    id: 'ssip',
    title: 'SSIP Prototype Funding',
    org: 'Student Startup & Innovation Policy · Gujarat',
    year: '2024',
    icon: 'coins',
    color: '#FF6EC7',
    description: 'Received government prototype funding under the Student Startup and Innovation Policy (SSIP) for the Scribe-Right AI rehabilitation project — validating its real-world potential.',
    impact: 'Government-backed validation of the project\'s innovation and market potential.',
    category: 'Funding & Recognition',
  },
];

function AwardCard({ award, index }) {
  const { title, org, year, icon, color, description, impact, category } = award;
  const IconComponent = ICON_MAP[icon] || Award;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass rounded-3xl p-7 border border-white/5 hover:border-white/20 group transition-all duration-400 relative overflow-hidden"
    >
      {/* Category badge */}
      <div className="font-mono text-xs text-white/30 tracking-widest uppercase mb-4">{category}</div>

      {/* Icon + Year */}
      <div className="flex items-start justify-between mb-5">
        <motion.div
          animate={{ rotate: [0, -5, 5, -3, 3, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: index * 0.8 }}
          className="w-16 h-16 rounded-3xl flex items-center justify-center"
          style={{ background: `${color}15`, border: `2px solid ${color}30`, boxShadow: `0 0 25px ${color}25` }}
        >
          <IconComponent size={24} style={{ color }} />
        </motion.div>
        <span className="font-mono text-xs text-white/30">{year}</span>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-xl text-white mb-2 leading-tight">{title}</h3>

      {/* Org */}
      <div className="font-mono text-xs mb-4" style={{ color }}>{org}</div>

      {/* Description */}
      <p className="font-body text-sm text-white/60 leading-relaxed mb-4">{description}</p>

      {/* Impact */}
      <div
        className="rounded-xl p-3 border-l-2"
        style={{ background: `${color}08`, borderColor: color }}
      >
        <div className="font-mono text-xs text-white/30 mb-1">Impact</div>
        <div className="font-body text-xs text-white/60 italic">{impact}</div>
      </div>

      {/* Top glow bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ boxShadow: `0 0 50px ${color}15` }}
      />
    </motion.div>
  );
}

export default function TrophyRoom() {
  return (
    <section id="awards" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-deep-black overflow-hidden star-bg">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, #FFD93D40, transparent)' }}
      />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Trophy Room"
          title="Recognition & Awards"
          subtitle="When work gets noticed at the national level."
          accent="gold"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {AWARDS.map((award, i) => (
            <AwardCard key={award.id} award={award} index={i} />
          ))}
        </div>

        {/* Gold medal spotlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-10 glass rounded-3xl p-8 border border-gold/20 text-center relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 50% 50%, #FFD93D, transparent 60%)' }}
          />
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="flex justify-center mb-4"
          >
            <Trophy size={48} className="text-gold" />
          </motion.div>
          <div className="font-display text-2xl font-bold text-gold mb-2">University Gold Medalist</div>
          <div className="font-mono text-sm text-white/50">CGPA 9.04/10 · Veer Narmad South Gujarat University · 2025</div>
          <div className="font-body text-sm text-white/40 mt-3 max-w-md mx-auto">
            The highest academic honor awarded to the top-performing student in the entire B.Sc. IT program.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
