import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../../shared';
import { publications } from '../../../data/publications';
import { ExternalLink, BookOpen, X } from 'lucide-react';

function PublicationCard({ pub, index }) {
  const [open, setOpen] = useState(false);
  const { title, publisher, publisherLabel, year, status, abstract, authors, doi, color, tags } = pub;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -4, scale: 1.01 }}
        onClick={() => setOpen(true)}
        className="glass rounded-3xl p-6 border border-white/5 hover:border-white/20 cursor-pointer group transition-all duration-300 relative overflow-hidden"
      >
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-3xl" style={{ background: color }} />

        <div className="pl-4">
          {/* Publisher */}
          <div className="flex items-center justify-between mb-3">
            <span
              className="font-mono text-xs px-3 py-1 rounded-full"
              style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
            >
              {publisherLabel}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-white/30">{year}</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded-full text-green-400 bg-green-400/10">{status}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display font-semibold text-white text-base leading-snug mb-3 group-hover:text-white transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Authors */}
          <div className="font-mono text-xs text-white/40 mb-4">{authors}</div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map(tag => (
              <span key={tag} className="font-mono text-xs px-2 py-0.5 rounded-md text-white/40 bg-white/5">{tag}</span>
            ))}
          </div>

          {/* Open hint */}
          <div className="flex items-center gap-2 font-mono text-xs text-white/30 group-hover:text-white/60 transition-colors">
            <BookOpen size={12} />
            Click to read abstract
          </div>
        </div>

        {/* Hover glow */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ boxShadow: `0 0 30px ${color}15` }}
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
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="glass rounded-3xl p-8 max-w-2xl w-full border relative overflow-hidden"
              style={{ borderColor: `${color}30` }}
            >
              <button onClick={() => setOpen(false)} className="absolute top-5 right-5 text-white/40 hover:text-white">
                <X size={20} />
              </button>

              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: color }} />

              <span className="font-mono text-xs px-3 py-1 rounded-full mb-4 inline-block" style={{ background: `${color}18`, color }}>
                {publisherLabel}
              </span>

              <h2 className="font-display text-xl font-bold text-white mb-3 leading-snug">{title}</h2>
              <div className="font-mono text-xs text-white/40 mb-6">{authors} · {year}</div>

              <div className="glass rounded-2xl p-4 mb-6">
                <div className="font-mono text-xs text-electric-cyan tracking-widest uppercase mb-2">Abstract</div>
                <p className="font-body text-sm text-white/70 leading-relaxed">{abstract}</p>
              </div>

              <div className="flex gap-3">
                <a
                  href={doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs text-white border border-white/20 hover:border-white/50 transition-all"
                >
                  <ExternalLink size={12} />
                  View Publication
                </a>
                <div className="font-mono text-xs px-3 py-2.5 rounded-xl text-green-400 bg-green-400/10">{status}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function DigitalLibrary() {
  return (
    <section id="publications" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy">
      <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Digital Library"
          title="Publications"
          subtitle="Research that contributes to the scientific community."
          accent="pink"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publications.map((pub, i) => (
            <PublicationCard key={pub.id} pub={pub} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
