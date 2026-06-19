import { motion } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { timelineData } from '../../../data/timeline';
import { GraduationCap, Star, Award, BookOpen, Code, Cpu, Trophy } from 'lucide-react';

const TYPE_ICONS = {
  education: GraduationCap,
  milestone: Star,
  award: Trophy,
  research: BookOpen,
  project: Code,
};

export default function FuturisticTimeline() {
  return (
    <section id="timeline" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy overflow-hidden star-bg">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Journey Log"
          title="The Timeline"
          subtitle="Every milestone on the path from curious student to AI researcher and builder."
          accent="cyan"
        />

        <div className="relative">
          {/* Center spine */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple via-electric-cyan to-pink-neon opacity-25" />

          <div className="space-y-12">
            {timelineData.map((item, i) => {
              const isLeft = i % 2 === 0;
              const { color, type } = item;
              const Icon = TYPE_ICONS[type] || Cpu;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: 0.04 }}
                  className={`relative flex items-center gap-4 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content card */}
                  <div className={`pl-14 md:pl-0 w-full md:w-[calc(50%-2.5rem)] ${
                    isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.015 }}
                      className="glass rounded-xl p-5 border border-white/5 hover:border-white/12 transition-all duration-300 group"
                    >
                      {/* Year label */}
                      <div
                        className="font-mono text-xs tracking-[0.25em] mb-2 font-semibold"
                        style={{ color }}
                      >
                        {item.year}
                      </div>
                      {/* Title */}
                      <div className="font-display font-semibold text-white text-sm leading-snug mb-1.5">
                        {item.title}
                      </div>
                      {/* Description */}
                      <div className="font-body text-xs text-white/45 leading-relaxed">
                        {item.description}
                      </div>

                      {/* Type pill */}
                      <div className={`mt-3 flex ${isLeft ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
                        <span
                          className="font-mono text-[10px] px-2 py-0.5 rounded-full capitalize"
                          style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                        >
                          {item.type}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center node */}
                  <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, type: 'spring' }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${color}18`,
                        border: `1.5px solid ${color}`,
                        boxShadow: `0 0 12px ${color}45`,
                      }}
                    >
                      <Icon size={12} style={{ color }} />
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block w-[calc(50%-2.5rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* End marker */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-10"
        >
          <div className="glass px-5 py-2.5 rounded-full border border-electric-cyan/25 font-mono text-xs text-electric-cyan/70 tracking-widest">
            The journey continues
          </div>
        </motion.div>
      </div>
    </section>
  );
}
