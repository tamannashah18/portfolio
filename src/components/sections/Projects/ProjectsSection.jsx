import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { projects } from '../../../data/projects';
import { ArrowRight, ChevronDown, Circle } from 'lucide-react';

const FILTERS = [
  { id: 'all',         label: 'All' },
  { id: 'research',    label: 'Research' },
  { id: 'ai-ml',       label: 'AI & ML' },
  { id: 'engineering', label: 'Engineering' },
];

function PipelineViz({ steps, color }) {
  return (
    <div className="flex items-center gap-1 flex-wrap mt-4">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-1">
          <span
            className="font-mono text-[10px] px-2 py-0.5 rounded-md"
            style={{ background: `${color}14`, border: `1px solid ${color}28`, color }}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <ArrowRight size={9} style={{ color, opacity: 0.45 }} />
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project, expanded, onToggle }) {
  const { title, subtitle, badge, badgeColor, description, tech, achievements, pipeline, color, tags } = project;

  const badgeColorMap = {
    'neon-purple':    '#6E44FF',
    'electric-cyan':  '#00E5FF',
    'gold':           '#FFD93D',
    'pink-neon':      '#FF6EC7',
  };
  const bc = badgeColorMap[badgeColor] || color;

  return (
    <motion.div
      layout
      whileHover={{ y: -3 }}
      className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/12 transition-all duration-300 group relative"
    >
      {/* Top accent line */}
      <div className="h-0.5" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

      <div className="p-6">
        {/* Badge */}
        <span
          className="font-mono text-[10px] px-2.5 py-1 rounded-full tracking-wide inline-block mb-4"
          style={{ background: `${bc}14`, border: `1px solid ${bc}28`, color: bc }}
        >
          {badge}
        </span>

        {/* Title */}
        <h3 className="font-display text-xl font-bold text-white mb-1">{title}</h3>
        <p className="font-mono text-xs text-white/35 mb-4">{subtitle}</p>

        {/* Description */}
        <p className="font-body text-sm text-white/55 leading-relaxed">{description}</p>

        {/* Pipeline */}
        <PipelineViz steps={pipeline} color={color} />

        {/* Achievements */}
        <div className="flex flex-wrap gap-2 mt-4">
          {achievements.map(({ label }) => (
            <span
              key={label}
              className="flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg glass border border-white/8 text-white/50"
            >
              <Circle size={5} style={{ fill: color, color }} />
              {label}
            </span>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tech.slice(0, 6).map(t => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-0.5 rounded-md"
              style={{ background: `${color}10`, color: `${color}CC` }}
            >
              {t}
            </span>
          ))}
          {tech.length > 6 && (
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-md text-white/25">+{tech.length - 6}</span>
          )}
        </div>

        {/* Expanded */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-white/8">
                <p className="font-body text-sm text-white/55 leading-relaxed mb-4">{project.longDescription}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-full"
                      style={{ background: `${color}14`, border: `1px solid ${color}28`, color }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer toggle */}
        <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
          <button
            onClick={onToggle}
            className="font-mono text-xs text-white/30 hover:text-white/70 transition-colors flex items-center gap-1.5"
          >
            {expanded ? 'Show less' : 'Show more'}
            <ChevronDown
              size={12}
              className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
          {/* Active indicator */}
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `0 0 36px ${color}15` }}
      />
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const filtered = projects
    .filter(p => filter === 'all' || p.category.includes(filter))
    .sort((a, b) => a.priority - b.priority);

  return (
    <section id="projects" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy">
      <div className="absolute inset-0 circuit-bg opacity-40 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10 min-w-0 w-full">

        <SectionTitle
          label="// The Experiments"
          title="Research & Engineering Projects"
          accent="purple"
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {FILTERS.map(({ id, label }) => (
            <motion.button
              key={id}
              onClick={() => setFilter(id)}
              whileTap={{ scale: 0.96 }}
              className={`font-mono text-xs px-5 py-2 rounded-xl border transition-all duration-250 tracking-widest uppercase ${
                filter === id
                  ? 'bg-neon-purple border-neon-purple text-white'
                  : 'glass border-white/10 text-white/40 hover:border-white/25 hover:text-white/60'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  expanded={expanded === project.id}
                  onToggle={() => setExpanded(expanded === project.id ? null : project.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
