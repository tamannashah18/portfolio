import { useState, useEffect, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useMouseParallax } from '../../shared';

// ─── 3D Holographic Core ──────────────────────────────────────────
function HolographicCore() {
  const meshRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
    }
    if (ringRef1.current) ringRef1.current.rotation.z = t * 0.5;
    if (ringRef2.current) ringRef2.current.rotation.x = t * 0.3;
  });

  return (
    <group>
      {/* Core sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <Sphere ref={meshRef} args={[1.4, 64, 64]}>
          <MeshDistortMaterial
            color="#6E44FF"
            attach="material"
            distort={0.35}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.85}
          />
        </Sphere>
      </Float>

      {/* Inner glow */}
      <Sphere args={[1.2, 32, 32]}>
        <meshStandardMaterial
          color="#00E5FF"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Outer halo */}
      <Sphere args={[1.8, 32, 32]}>
        <meshStandardMaterial
          color="#6E44FF"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
          wireframe
        />
      </Sphere>

      {/* Orbital ring 1 */}
      <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.015, 8, 100]} />
        <meshStandardMaterial color="#00E5FF" transparent opacity={0.5} />
      </mesh>

      {/* Orbital ring 2 */}
      <mesh ref={ringRef2} rotation={[0.8, 0.3, 0]}>
        <torusGeometry args={[2.8, 0.01, 8, 100]} />
        <meshStandardMaterial color="#6E44FF" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function StarField() {
  const ref = useRef();
  const positions = new Float32Array(5000 * 3).map(() => (Math.random() - 0.5) * 80);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={5000} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

// ─── Rotating Titles ──────────────────────────────────────────────
const TITLES = ['AI Systems', 'Machine Learning', 'Computer Vision', 'Software Engineering', 'Intelligent Systems', 'Research & Innovation'];

function RotatingTitle() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TITLES.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="h-10 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="block font-mono text-electric-cyan text-lg md:text-xl"
        >
          {TITLES[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ─── Identity Badges ──────────────────────────────────────────────
const IDENTITY = [
  { label: 'Researcher', color: '#6E44FF' },
  { label: 'Builder', color: '#00E5FF' },
  { label: 'Founder-Minded Engineer', color: '#FF6EC7' },
  { label: 'Innovator', color: '#FFD93D' },
];

// ─── Hero Section ─────────────────────────────────────────────────
export default function HeroSection() {
  const parallax = useMouseParallax(0.015);

  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-deep-black star-bg py-32">
      {/* 3D Canvas background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={1.5} color="#6E44FF" />
          <pointLight position={[-5, -5, 5]} intensity={0.8} color="#00E5FF" />
          <pointLight position={[0, 5, -5]} intensity={0.4} color="#FF6EC7" />
          <Suspense fallback={null}>
            <HolographicCore />
            <StarField />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-deep-black via-transparent to-deep-black pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-40 z-[1] bg-gradient-to-t from-deep-black to-transparent pointer-events-none" />

      {/* Text content */}
      <div
        className="relative z-[2] w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left md:text-center"
        style={{ transform: `translate(${parallax.x * 0.5}px, ${parallax.y * 0.5}px)` }}
      >
        {/* Status chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 border border-neon-purple/20"
        >
          <span className="live-dot" />
          <span className="font-mono text-xs text-white/60 tracking-widest">OPEN TO OPPORTUNITIES · 2026</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="font-display text-6xl md:text-8xl font-bold text-white mb-4 leading-none"
        >
          Tamanna
          <br />
          <span className="gradient-text">Shah</span>
        </motion.h1>

        {/* Identity badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-3 justify-start md:justify-center mb-6"
        >
          {IDENTITY.map(({ label, color }, i) => (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="font-mono text-xs px-3 py-1 rounded-full glass border"
              style={{ color, borderColor: `${color}40` }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>

        {/* Rotating title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mb-8 font-mono text-base text-white/40"
        >
          Currently exploring → <RotatingTitle />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="font-body text-lg text-white/60 max-w-xl mx-auto mb-10"
        >
          Building intelligent systems that solve real-world problems — from research labs to production deployments.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-wrap gap-4 justify-start md:justify-center"
        >
          <button
            onClick={scrollToAbout}
            className="group px-8 py-4 rounded-2xl font-display font-semibold text-sm text-white
              relative overflow-hidden transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #6E44FF, #00E5FF)' }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter The Lab
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>

          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-4 rounded-2xl border border-white/20 font-display font-semibold text-sm text-white/80
              hover:border-electric-cyan hover:text-electric-cyan transition-all duration-300"
          >
            Let's Collaborate
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-16 flex flex-wrap gap-8 justify-start md:justify-center"
        >
          {[
            { val: '9.04', label: 'CGPA', color: '#FFD93D' },
            { val: '4+', label: 'Live Projects', color: '#00E5FF' },
            { val: '3', label: 'Patents', color: '#6E44FF' },
            { val: '2+', label: 'Publications', color: '#FF6EC7' },
          ].map(({ val, label, color }) => (
            <div key={label} className="text-center">
              <div className="font-display text-2xl font-bold" style={{ color }}>{val}</div>
              <div className="font-mono text-xs text-white/40 tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] text-white/30 hover:text-white/60 transition-colors"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={28} />
        </motion.div>
      </motion.button>
    </section>
  );
}
