import { motion } from 'framer-motion';
import { SectionTitle, AnimatedCounter } from '../../shared';

const METRICS = [
  { target: 4,    suffix: '+', prefix: '', label: 'Production Applications', color: '#00E5FF' },
  { target: 2,    suffix: '+', prefix: '', label: 'Research Publications',   color: '#FF6EC7' },
  { target: 3,    suffix: '+', prefix: '', label: 'Patents & Applications',  color: '#6E44FF' },
  { target: 2,    suffix: '',  prefix: '', label: 'IIT Bombay Experiences',  color: '#FFD93D' },
  { target: 9.04, suffix: '',  prefix: '', label: 'CGPA / 10',              color: '#FFD93D' },
  { target: 1,    suffix: '',  prefix: '', label: 'University Gold Medal',   color: '#FFD93D' },
];

export default function ImpactDashboard() {
  return (
    <section id="impact" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-deep-black overflow-hidden star-bg">
      <div
        className="absolute inset-0 opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #6E44FF, transparent)' }}
      />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Impact Metrics"
          title="The Numbers"
          subtitle="Research, innovation, and engineering — measured in real impact."
          accent="purple"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
            >
              <AnimatedCounter
                target={metric.target}
                suffix={metric.suffix}
                prefix={metric.prefix}
                label={metric.label}
                color={metric.color}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 glass px-7 py-3.5 rounded-xl border border-neon-purple/15">
            <span className="font-mono text-sm text-white/40">Not just studying technology —</span>
            <span className="font-display font-semibold text-sm gradient-text">
              Researching, Building, Deploying, Innovating.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
