import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Send, MessageSquare } from 'lucide-react';

// ─── Hooks ────────────────────────────────────────────────────────
export function useMouseParallax(strength = 0.02) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * strength * 100;
      const y = (e.clientY / window.innerHeight - 0.5) * strength * 100;
      setOffset({ x, y });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [strength]);
  return offset;
}

export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, start]);
  return count;
}

export function useKonami(callback) {
  const sequence = useRef([]);
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  useEffect(() => {
    const handler = (e) => {
      sequence.current = [...sequence.current, e.key].slice(-10);
      if (sequence.current.join(',') === KONAMI.join(',')) callback();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [callback]);
}

// ─── UI Primitives ────────────────────────────────────────────────
export function GlassCard({ children, className = '', glow = false, onClick }) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${glow ? 'glow-purple' : ''} ${className}`}
      whileHover={{ scale: 1.01, borderColor: 'rgba(110,68,255,0.3)' }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export function NeonButton({ children, href, onClick, variant = 'purple', className = '' }) {
  const colors = {
    purple: 'border-neon-purple text-neon-purple hover:bg-neon-purple',
    cyan:   'border-electric-cyan text-electric-cyan hover:bg-electric-cyan',
    gold:   'border-gold text-gold hover:bg-gold',
    pink:   'border-pink-neon text-pink-neon hover:bg-pink-neon',
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-display font-semibold text-sm
        transition-all duration-300 hover:text-deep-black hover:shadow-lg group
        ${colors[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}

export function SectionTitle({ label, title, subtitle, accent = 'purple' }) {
  const accentColors = {
    purple: 'text-neon-purple',
    cyan: 'text-electric-cyan',
    gold: 'text-gold',
    pink: 'text-pink-neon',
  };
  return (
    <div className="text-center mb-20">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`font-mono text-xs tracking-[0.3em] uppercase ${accentColors[accent]} mb-2 block`}
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-display text-4xl md:text-5xl font-bold text-white mb-3"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/45 font-body max-w-2xl mx-auto text-base italic px-4"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export function AnimatedCounter({ target, suffix = '', prefix = '', label, color = '#6E44FF', icon }) {
  const [ref, inView] = useInView(0.3);
  const count = useCounter(typeof target === 'number' ? target : 0, 2200, inView);
  const displayValue = typeof target === 'number' ? `${prefix}${count}${suffix}` : target;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className="glass rounded-2xl p-5 text-center group transition-all duration-300 relative overflow-hidden"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div
        className="font-display text-3xl font-bold mb-1.5 transition-all duration-300 group-hover:scale-110"
        style={{ color }}
      >
        {displayValue}
      </div>
      <div className="font-mono text-xs text-white/45 tracking-wider uppercase leading-tight">{label}</div>
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `0 0 30px ${color}40` }}
      />
    </motion.div>
  );
}

// ─── Custom Cursor ─────────────────────────────────────────────────
export function CursorTrail() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (dotRef.current) {
        dotRef.current.style.left = mx - 4 + 'px';
        dotRef.current.style.top = my - 4 + 'px';
      }
      if (ringRef.current) {
        ringRef.current.style.left = rx - 18 + 'px';
        ringRef.current.style.top = ry - 18 + 'px';
      }
      requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', onMove);
    animate();
    const onEnter = () => { if (ringRef.current) { ringRef.current.style.width = '60px'; ringRef.current.style.height = '60px'; ringRef.current.style.borderColor = 'rgba(0,229,255,0.6)'; }};
    const onLeave = () => { if (ringRef.current) { ringRef.current.style.width = '36px'; ringRef.current.style.height = '36px'; ringRef.current.style.borderColor = 'rgba(110,68,255,0.6)'; }};
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
