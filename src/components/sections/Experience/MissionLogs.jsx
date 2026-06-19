import { motion } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { Briefcase, Calendar, MapPin, Building, Rocket, Package } from 'lucide-react';

const ICON_MAP = {
  building: Building,
  rocket: Rocket,
  briefcase: Briefcase,
};

const EXPERIENCES = [
  {
    id: 'eyantra-dev',
    role: 'Junior Technical Assistant Developer',
    company: 'e-Yantra, IIT Bombay',
    period: '2026 – Present',
    type: 'Full-Time',
    location: 'Remote / Mumbai',
    color: '#FFD93D',
    icon: 'building',
    project: 'e-Yantra Platform',
    description: 'Contributing to the development and maintenance of the e-Yantra innovation platform used by thousands of students across India.',
    responsibilities: [
      'Website redesign and modern UX overhaul',
      'Learning Management System (LMS) integration',
      'Technical documentation and developer guides',
      'Platform feature development and bug fixes',
    ],
    tech: ['Laravel', 'VueJS', 'Tailwind', 'MySQL', 'PHP'],
    badge: 'Current Role',
    badgeColor: '#22c55e',
  },
  {
    id: 'eyantra-intern',
    role: 'Software Development Intern',
    company: 'e-Yantra, IIT Bombay',
    period: '2024',
    type: 'Internship',
    location: 'IIT Bombay',
    color: '#00E5FF',
    icon: 'rocket',
    project: 'Draft Ease',
    description: 'Selected as intern at one of India\'s premier robotics and engineering research labs. Built Draft Ease — an automated document generation platform.',
    responsibilities: [
      'Designed and built automated document generation system',
      'Developed reusable template design system',
      'Implemented bulk document generation pipeline',
      'Integrated LaTeX and Word document export',
    ],
    tech: ['Laravel', 'VueJS', 'MySQL', 'Tailwind', 'PHP'],
    badge: 'IIT Bombay',
    badgeColor: '#FFD93D',
  },
  {
    id: 'treta',
    role: 'Software Developer Intern',
    company: 'Treta Infotech',
    period: '2023–2024',
    type: 'Internship',
    location: 'Surat, Gujarat',
    color: '#FF6EC7',
    icon: 'briefcase',
    project: 'Time Tracker',
    description: 'Developed a full-stack enterprise time tracking application with rich reporting, analytics, and team management features.',
    responsibilities: [
      'Built React frontend with rich data visualizations',
      'Developed .NET Core REST API backend',
      'Designed SQL Server database schema',
      'Implemented team management and reporting modules',
    ],
    tech: ['React', '.NET', 'C#', 'Bootstrap', 'SQL Server'],
    badge: 'Industry',
    badgeColor: '#6E44FF',
  },
];

export default function MissionLogs() {
  return (
    <section id="experience" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Mission Logs"
          title="Experience"
          subtitle="Missions completed. Impact delivered."
          accent="gold"
        />

        <div className="space-y-10">
          {EXPERIENCES.map((exp, i) => {
            const IconComponent = ICON_MAP[exp.icon] || Briefcase;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.005 }}
                className="glass rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between p-6 pb-4 gap-4">
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${exp.color}15`, border: `1.5px solid ${exp.color}30` }}
                    >
                      <IconComponent size={22} style={{ color: exp.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-bold text-white text-lg">{exp.role}</h3>
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded-full hidden md:inline-block"
                          style={{ background: `${exp.badgeColor}18`, color: exp.badgeColor, border: `1px solid ${exp.badgeColor}25` }}
                        >
                          {exp.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-xs text-white/50">
                        <span className="flex items-center gap-1">
                          <Briefcase size={10} />
                          {exp.company}
                        </span>
                        <span className="text-white/20">·</span>
                        <span className="flex items-center gap-1">
                          <Calendar size={10} />
                          {exp.period}
                        </span>
                        <span className="text-white/20 hidden md:inline">·</span>
                        <span className="items-center gap-1 hidden md:flex">
                          <MapPin size={10} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project pill */}
                  <div
                    className="font-mono text-xs px-3 py-2 rounded-xl flex-shrink-0 flex items-center gap-1.5"
                    style={{ background: `${exp.color}12`, border: `1px solid ${exp.color}20`, color: exp.color }}
                  >
                    <Package size={12} />
                    {exp.project}
                  </div>
                </div>

              {/* Body */}
              <div className="px-6 pb-6">
                <div className="h-px bg-white/5 mb-4" />
                <p className="font-body text-sm text-white/60 leading-relaxed mb-5">{exp.description}</p>

                {/* Responsibilities */}
                <div className="grid md:grid-cols-2 gap-2 mb-5">
                  {exp.responsibilities.map((r, ri) => (
                    <motion.div
                      key={ri}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + ri * 0.05 }}
                      className="flex items-start gap-2 font-mono text-xs text-white/50"
                    >
                      <span style={{ color: exp.color }} className="mt-0.5 flex-shrink-0">▸</span>
                      {r}
                    </motion.div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(t => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-lg"
                      style={{ background: `${exp.color}10`, color: `${exp.color}CC` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5" style={{ background: exp.color }} />
            </motion.div>
          ); })}
        </div>
      </div>
    </section>
  );
}
