import { useRef, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

function FloatingCube({ position, color, size = 0.5 }) {
  const ref = useRef();
  const offset = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime + offset.current;
      ref.current.rotation.x = t * 0.4;
      ref.current.rotation.y = t * 0.3;
      ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.8}
        emissive={color}
        emissiveIntensity={0.2}
        wireframe
      />
    </mesh>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#7b2fff" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#00f5ff" />
      <Stars radius={80} depth={50} count={3000} factor={3} fade speed={0.3} />
      <FloatingCube position={[-4, 1, -2]} color="#00f5ff" size={0.6} />
      <FloatingCube position={[4, -1, -3]} color="#7b2fff" size={0.8} />
      <FloatingCube position={[2, 3, -4]} color="#ff2d78" size={0.4} />
      <FloatingCube position={[-3, -2, -2]} color="#00ff88" size={0.5} />
      <FloatingCube position={[0, -3, -1]} color="#00f5ff" size={0.3} />
    </>
  );
}

const projects = [
  {
    id: 1,
    title: '3D E-Commerce Platform',
    category: 'Full-Stack',
    description:
      'A next-gen shopping experience with 3D product previews, AR try-on, and AI-powered recommendations. Built with React, Three.js, and Node.js.',
    tech: ['React', 'Three.js', 'Node.js', 'MongoDB', 'Stripe'],
    color: '#00f5ff',
    gradient: 'linear-gradient(135deg, #00f5ff22, #7b2fff22)',
    border: '#00f5ff33',
    icon: '⊞',
    metrics: { stars: '1.2k', forks: '234', views: '50k' },
  },
  {
    id: 2,
    title: 'AI Design Studio',
    category: 'AI / Design',
    description:
      'Web-based design tool powered by AI that generates UI components, color palettes, and layouts from natural language prompts.',
    tech: ['Next.js', 'OpenAI API', 'Canvas API', 'TypeScript', 'Redis'],
    color: '#7b2fff',
    gradient: 'linear-gradient(135deg, #7b2fff22, #ff2d7822)',
    border: '#7b2fff33',
    icon: '⊙',
    metrics: { stars: '2.1k', forks: '412', views: '120k' },
  },
  {
    id: 3,
    title: 'Real-Time Collaboration',
    category: 'SaaS',
    description:
      'Figma-like collaborative whiteboard with real-time multiplayer, version history, and smart shape recognition.',
    tech: ['React', 'WebSockets', 'CRDT', 'PostgreSQL', 'WebRTC'],
    color: '#ff2d78',
    gradient: 'linear-gradient(135deg, #ff2d7822, #7b2fff22)',
    border: '#ff2d7833',
    icon: '◈',
    metrics: { stars: '890', forks: '156', views: '35k' },
  },
  {
    id: 4,
    title: 'Crypto Dashboard',
    category: 'FinTech',
    description:
      'Real-time crypto analytics platform with 3D charts, portfolio tracking, DeFi integrations, and ML-powered price predictions.',
    tech: ['React', 'D3.js', 'WebSockets', 'Python', 'FastAPI'],
    color: '#00ff88',
    gradient: 'linear-gradient(135deg, #00ff8822, #00f5ff22)',
    border: '#00ff8833',
    icon: '◎',
    metrics: { stars: '650', forks: '98', views: '28k' },
  },
  {
    id: 5,
    title: 'Social Music App',
    category: 'Mobile / Web',
    description:
      'Spotify-like music platform with social features, collaborative playlists, and AI-generated music recommendations.',
    tech: ['React Native', 'Node.js', 'GraphQL', 'Spotify API', 'AWS'],
    color: '#7b2fff',
    gradient: 'linear-gradient(135deg, #7b2fff22, #00f5ff22)',
    border: '#7b2fff33',
    icon: '◉',
    metrics: { stars: '450', forks: '67', views: '18k' },
  },
  {
    id: 6,
    title: 'AR Portfolio Builder',
    category: '3D / AR',
    description:
      'Create stunning AR-powered portfolio sites with 3D models, spatial audio, and interactive WebXR experiences.',
    tech: ['Three.js', 'WebXR', 'React', 'Blender', 'GSAP'],
    color: '#ff2d78',
    gradient: 'linear-gradient(135deg, #ff2d7822, #00f5ff22)',
    border: '#ff2d7833',
    icon: '⊗',
    metrics: { stars: '320', forks: '45', views: '12k' },
  },
];

const categories = ['All', 'Full-Stack', 'AI / Design', 'SaaS', 'FinTech', 'Mobile / Web', '3D / AR'];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      style={{
        background: project.gradient,
        border: `1px solid ${project.border}`,
        borderRadius: 20,
        padding: '2rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(20px)',
        transition: 'box-shadow 0.3s',
        boxShadow: hovered ? `0 20px 60px ${project.color}22` : '0 4px 20px rgba(0,0,0,0.3)',
      }}
    >
      {/* Corner accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: `radial-gradient(circle at top right, ${project.color}20, transparent 70%)`,
          borderRadius: '0 20px 0 0',
        }}
      />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <span
          style={{
            fontSize: '2rem',
            color: project.color,
            lineHeight: 1,
          }}
        >
          {project.icon}
        </span>
        <span
          style={{
            fontSize: '0.7rem',
            fontFamily: "'Space Mono', monospace",
            color: project.color,
            background: `${project.color}15`,
            border: `1px solid ${project.color}33`,
            padding: '0.25rem 0.75rem',
            borderRadius: 50,
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          {project.category}
        </span>
      </div>

      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.75rem', lineHeight: 1.3 }}>
        {project.title}
      </h3>

      <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.7, marginBottom: '1.5rem' }}>
        {project.description}
      </p>

      {/* Tech Stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: '0.72rem',
              fontFamily: "'Space Mono', monospace",
              color: '#475569',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              padding: '0.2rem 0.6rem',
              borderRadius: 4,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Metrics */}
      <div
        style={{
          display: 'flex',
          gap: '1.25rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {Object.entries(project.metrics).map(([key, val]) => (
          <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.85rem',
                fontWeight: 700,
                color: project.color,
              }}
            >
              {val}
            </span>
            <span style={{ fontSize: '0.7rem', color: '#334155', textTransform: 'capitalize' }}>{key}</span>
          </div>
        ))}

        {/* CTA */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: `1px solid ${project.color}44`,
              background: `${project.color}10`,
              color: project.color,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title="View Live"
          >
            ↗
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: '#64748b',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            title="View Code"
          >
            ⌥
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      style={{
        minHeight: '100vh',
        padding: '8rem 6vw 6rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 20% 80%, rgba(0,245,255,0.05) 0%, transparent 60%)',
      }}
    >
      {/* 3D Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.5 }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.8rem',
              color: '#ff2d78',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ width: 30, height: 1, background: '#ff2d78' }} />
            What I've Built
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
            }}
          >
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #ff2d78, #7b2fff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '3rem' }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '0.4rem 1.1rem',
                borderRadius: 50,
                border: activeFilter === cat ? '1px solid #00f5ff' : '1px solid rgba(255,255,255,0.1)',
                background: activeFilter === cat ? 'rgba(0,245,255,0.1)' : 'transparent',
                color: activeFilter === cat ? '#00f5ff' : '#475569',
                fontSize: '0.8rem',
                fontFamily: "'Space Mono', monospace",
                cursor: 'pointer',
                transition: 'all 0.25s',
                letterSpacing: '0.5px',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', paddingTop: '1rem' }}
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,45,120,0.3)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.85rem 2.2rem',
              border: '1.5px solid rgba(255,45,120,0.4)',
              borderRadius: 50,
              color: '#ff2d78',
              fontSize: '0.9rem',
              fontWeight: 600,
              background: 'rgba(255,45,120,0.05)',
              transition: 'all 0.3s',
            }}
          >
            View All Projects on GitHub ↗
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
