import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';

function SkillOrb({ position, color, scale = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color={color}
          wireframe={false}
          roughness={0.1}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function DNA() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  const points = [];
  const count = 20;
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 4;
    const y = (i / count) * 6 - 3;
    points.push({
      x1: Math.cos(t) * 1.5,
      y,
      z1: Math.sin(t) * 1.5,
      x2: Math.cos(t + Math.PI) * 1.5,
      z2: Math.sin(t + Math.PI) * 1.5,
      color: i % 3 === 0 ? '#00f5ff' : i % 3 === 1 ? '#7b2fff' : '#ff2d78',
    });
  }

  return (
    <group ref={group}>
      {points.map((p, i) => (
        <group key={i}>
          <mesh position={[p.x1, p.y, p.z1]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.5} metalness={0.8} />
          </mesh>
          <mesh position={[p.x2, p.y, p.z2]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.5} metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const skills = [
  {
    category: 'Frontend',
    color: '#00f5ff',
    icon: '◈',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 88 },
      { name: 'Three.js / R3F', level: 82 },
      { name: 'CSS / Tailwind', level: 92 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    category: 'Backend',
    color: '#7b2fff',
    icon: '◉',
    items: [
      { name: 'Node.js / Express', level: 88 },
      { name: 'Python / FastAPI', level: 80 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  {
    category: 'Design & Tools',
    color: '#ff2d78',
    icon: '◎',
    items: [
      { name: 'Figma', level: 90 },
      { name: 'UI/UX Design', level: 85 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker', level: 72 },
      { name: 'AWS / Vercel', level: 78 },
    ],
  },
];

const techBadges = [
  'React', 'Next.js', 'TypeScript', 'Three.js', 'Node.js', 'Python',
  'PostgreSQL', 'MongoDB', 'GraphQL', 'Figma', 'Docker', 'AWS',
  'Redis', 'WebGL', 'GSAP', 'Tailwind',
];

function SkillBar({ name, level, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      style={{ marginBottom: '1.2rem' }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '0.4rem',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 500 }}>{name}</span>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.75rem',
            color,
            fontWeight: 700,
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: 6,
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: index * 0.08, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: 3,
            boxShadow: `0 0 10px ${color}55`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        minHeight: '100vh',
        padding: '8rem 6vw 6rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 80% 20%, rgba(123,47,255,0.08) 0%, transparent 60%)',
      }}
    >
      {/* 3D Background Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.6 }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#00f5ff" />
            <pointLight position={[-5, -5, 5]} intensity={0.8} color="#7b2fff" />
            <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
            <SkillOrb position={[-5, 2, -3]} color="#00f5ff" scale={0.8} />
            <SkillOrb position={[5, -2, -3]} color="#7b2fff" scale={0.6} />
            <SkillOrb position={[0, 3, -5]} color="#ff2d78" scale={0.5} />
            <DNA />
          </Suspense>
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '4rem' }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.8rem',
              color: '#7b2fff',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ width: 30, height: 1, background: '#7b2fff' }} />
            What I Know
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
            }}
          >
            My{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #7b2fff, #ff2d78)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Skills
            </span>
          </h2>
          <p style={{ color: '#475569', fontSize: '1rem', marginTop: '0.75rem', maxWidth: 500, lineHeight: 1.7 }}>
            A curated toolkit of technologies I use to build exceptional digital products.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem',
          }}
        >
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.15 }}
              whileHover={{ y: -5 }}
              style={{
                padding: '2rem',
                background: 'rgba(5,8,22,0.8)',
                border: `1px solid ${group.color}22`,
                borderRadius: 20,
                backdropFilter: 'blur(20px)',
                transition: 'all 0.3s',
                boxShadow: `0 0 30px ${group.color}11`,
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.75rem',
                  paddingBottom: '1rem',
                  borderBottom: `1px solid ${group.color}22`,
                }}
              >
                <span style={{ fontSize: '1.5rem', color: group.color }}>{group.icon}</span>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#e2e8f0', letterSpacing: '0.5px' }}>
                  {group.category}
                </h3>
              </div>

              {/* Skill Bars */}
              {group.items.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={group.color}
                  index={si}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3
            style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#475569',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.8rem',
            }}
          >
            Also Experienced With
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {techBadges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.08, borderColor: '#00f5ff', color: '#00f5ff' }}
                style={{
                  padding: '0.45rem 1.1rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 50,
                  fontSize: '0.82rem',
                  fontFamily: "'Space Mono', monospace",
                  color: '#64748b',
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'all 0.25s',
                  cursor: 'default',
                  letterSpacing: '0.5px',
                }}
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
