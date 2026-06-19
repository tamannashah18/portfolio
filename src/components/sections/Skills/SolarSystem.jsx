import { useRef, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SectionTitle } from '../../shared';
import { skillsData } from '../../../data/skills';

// ─── Orbiting Skill Planet ────────────────────────────────────────
function SkillPlanet({ skill, orbitRadius, angle, speed, orbitTilt = 0 }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const time = useRef(angle);

  useFrame((_, delta) => {
    time.current += delta * speed;
    const x = Math.cos(time.current) * orbitRadius;
    const z = Math.sin(time.current) * orbitRadius;
    const y = Math.sin(time.current) * orbitRadius * Math.sin(orbitTilt);
    if (ref.current) {
      ref.current.position.set(x, y, z);
      ref.current.rotation.y += delta;
    }
  });

  const color = new THREE.Color(skill.color);

  return (
    <group ref={ref}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.4 : 1}
      >
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          roughness={0.2}
          metalness={0.8}
          emissive={skill.color}
          emissiveIntensity={hovered ? 0.6 : 0.2}
        />
      </mesh>
      {hovered && (
        <Html distanceFactor={8}>
          <div
            className="glass px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap pointer-events-none"
            style={{ color: skill.color, borderColor: `${skill.color}40`, border: `1px solid` }}
          >
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// ─── Center AI Star ───────────────────────────────────────────────
function CenterStar() {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.3;
      ref.current.rotation.x = t * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshStandardMaterial
          color="#FFD93D"
          wireframe
          transparent
          opacity={0.7}
          emissive="#FFD93D"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Core glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#FFD93D"
          transparent
          opacity={0.15}
          emissive="#FFD93D"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
}

// ─── Orbit Ring ───────────────────────────────────────────────────
function OrbitRing({ radius, tilt = 0 }) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 100]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0.07} />
    </mesh>
  );
}

// ─── Full Scene ───────────────────────────────────────────────────
function SolarSystemScene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FFD93D" />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#6E44FF" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#00E5FF" />

      <CenterStar />

      {skillsData.orbits.map((orbit, oi) => (
        <group key={oi}>
          <OrbitRing radius={orbit.radius / 60} tilt={oi * 0.2} />
          {orbit.skills.map((skill, si) => (
            <SkillPlanet
              key={skill.name}
              skill={skill}
              orbitRadius={orbit.radius / 60}
              angle={(si / orbit.skills.length) * Math.PI * 2}
              speed={orbit.speed}
              orbitTilt={oi * 0.15}
            />
          ))}
        </group>
      ))}
    </>
  );
}

// ─── Fallback Skill Grid ──────────────────────────────────────────
function SkillGrid() {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
      {skillsData.orbits.flatMap(o => o.skills).map((skill) => (
        <motion.div
          key={skill.name}
          whileHover={{ scale: 1.08, y: -4 }}
          className="glass rounded-2xl py-3 px-4 text-center border border-white/5 hover:border-white/20 transition-all duration-300 group"
        >
          <div className="font-mono text-xs font-semibold" style={{ color: skill.color }}>{skill.name}</div>
        </motion.div>
      ))}
    </div>
  );
}

export default function SolarSystem() {
  return (
    <section id="skills" className="relative py-36 px-4 sm:px-6 lg:px-8 bg-dark-navy overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,217,61,0.06), transparent)' }} />

      <div className="max-w-7xl mx-auto relative z-10 min-w-0 w-full">
        <SectionTitle
          label="// Skills Universe"
          title="The Solar System"
          subtitle="Artificial Intelligence at the center — everything orbits around it."
          accent="gold"
        />

        {/* 3D Canvas */}
        <div className="h-[500px] rounded-3xl glass overflow-hidden border border-white/5 mb-10">
          <Canvas camera={{ position: [0, 2, 8], fov: 55 }}>
            <Suspense fallback={null}>
              <SolarSystemScene />
            </Suspense>
          </Canvas>
        </div>

        {/* Legend */}
        <div className="mb-6 flex flex-wrap gap-4 justify-center">
          {skillsData.orbits.map((orbit, i) => (
            <div key={i} className="flex items-center gap-2 font-mono text-xs text-white/40">
              <div className="w-2 h-2 rounded-full bg-white/30" />
              Orbit {i + 1}: {orbit.skills.map(s => s.name).join(', ')}
            </div>
          ))}
        </div>

        {/* Fallback grid */}
        <SkillGrid />
      </div>
    </section>
  );
}
