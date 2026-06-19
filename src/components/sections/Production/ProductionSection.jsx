import { motion } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { productionProjects, builtDeployedItems } from '../../../data/production';
import { ExternalLink, CheckCircle, Globe, ArrowRight } from 'lucide-react';

// ─── Browser Mockup Component ──────────────────────────────────────
function BrowserMockup({ url, color, children }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
          <div className="w-3 h-3 rounded-full bg-green-400/70" />
        </div>
        <div className="flex-1 mx-4">
          <div className="flex items-center gap-2 glass px-3 py-1 rounded-full max-w-xs">
            <Globe size={10} className="text-white/30" />
            <span className="font-mono text-xs text-white/50">{url}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className="live-dot" />
          <span className="font-mono text-xs text-green-400">LIVE</span>
        </div>
      </div>
      {/* Viewport */}
      <div
        className="aspect-video flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${color}08, #0D0D0D)` }}
      >
        {children}
      </div>
    </div>
  );
}

// ─── Client Site Card ──────────────────────────────────────────────
function ClientSiteCard({ project, index }) {
  const { title, subtitle, url, displayUrl, category, responsibilities, stats, description, color, impact } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="glass rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 group transition-all duration-400"
    >
      <div className="p-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left: Browser mockup */}
          <div>
            <BrowserMockup url={displayUrl} color={color}>
              {/* Simulated website preview */}
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-bold"
                  style={{ background: `${color}25`, border: `2px solid ${color}40` }}
                >
                  {title.charAt(0)}
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-white text-lg">{title}</div>
                  <div className="font-mono text-xs text-white/40 mt-1">{subtitle}</div>
                </div>
                {/* Fake UI elements */}
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-1.5 rounded-full" style={{ width: `${40 + i * 20}px`, background: `${color}40` }} />
                  ))}
                </div>
              </div>

              {/* Scanline effect */}
              <div
                className="absolute inset-0 pointer-events-none opacity-10"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)' }}
              />
            </BrowserMockup>
          </div>

          {/* Right: Info */}
          <div>
            {/* Category badge */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="font-mono text-xs px-3 py-1 rounded-full"
                style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
              >
                {category}
              </span>
              <div className="flex items-center gap-1.5">
                <div className="live-dot" />
                <span className="font-mono text-xs text-green-400 tracking-widest">LIVE PRODUCTION</span>
              </div>
            </div>

            <h3 className="font-display text-3xl font-bold text-white mb-2">{title}</h3>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-5">{description}</p>

            {/* Responsibilities */}
            <div className="mb-5">
              <div className="font-mono text-xs text-white/30 tracking-widest uppercase mb-2">Responsibilities</div>
              <div className="flex flex-wrap gap-2">
                {responsibilities.map(r => (
                  <span key={r} className="flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-lg glass border border-white/10 text-white/60">
                    <CheckCircle size={10} style={{ color }} />
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {stats.map(s => (
                <div
                  key={s}
                  className="font-mono text-xs px-3 py-1.5 rounded-xl font-semibold"
                  style={{ background: `${color}20`, color }}
                >
                  ✓ {s}
                </div>
              ))}
            </div>

            {/* Impact */}
            <div className="glass rounded-xl p-3 mb-5 border border-white/5">
              <div className="font-mono text-xs text-white/30 mb-1">Impact</div>
              <div className="font-body text-sm text-white/70 italic">{impact}</div>
            </div>

            {/* CTA */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-semibold text-sm text-white transition-all duration-300 group/btn"
              style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
            >
              <Globe size={14} />
              Visit Live Website
              <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
    </motion.div>
  );
}

// ─── Built & Deployed Strip ────────────────────────────────────────
function BuiltDeployed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="mt-16"
    >
      <div className="text-center mb-8">
        <div className="font-mono text-xs text-electric-cyan tracking-[0.3em] uppercase mb-2">// Built & Deployed</div>
        <div className="font-display text-2xl font-bold text-white">Live Systems on the Internet</div>
        <div className="font-body text-sm text-white/40 mt-2 italic">
          Not just built. Running right now.
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {builtDeployedItems.map((item, i) => (
          <motion.a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass rounded-2xl p-4 border border-white/5 hover:border-white/20 transition-all duration-300 group"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="live-dot" />
              <span className="font-mono text-xs text-green-400 tracking-widest">LIVE</span>
            </div>
            <div className="font-display font-bold text-white text-sm mb-1">{item.name}</div>
            <div className="font-mono text-xs mb-2" style={{ color: item.color }}>{item.category}</div>
            <div className="font-mono text-xs text-white/30">{item.year}</div>
            <ExternalLink
              size={12}
              className="absolute top-4 right-4 text-white/20 group-hover:text-white/60 transition-colors"
            />
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Production Section ────────────────────────────────────────────
export default function ProductionSection() {
  return (
    <section id="production" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-deep-black">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Real-World Impact"
          title="Projects in Production"
          subtitle="Research is where ideas begin. Production is where they prove themselves."
          accent="cyan"
        />

        <div className="space-y-8">
          {productionProjects.map((project, i) => (
            <ClientSiteCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <BuiltDeployed />
      </div>
    </section>
  );
}
