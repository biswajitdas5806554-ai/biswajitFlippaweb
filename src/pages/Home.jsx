import { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

function AnimatedSphere() {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.08;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <Sphere args={[1.8, 64, 64]}>
          <MeshDistortMaterial
            color="#7b2fff"
            distort={0.35}
            speed={2}
            roughness={0.1}
            metalness={0.9}
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

function OrbitRings() {
  const r1 = useRef(), r2 = useRef(), r3 = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (r1.current) r1.current.rotation.z = t * 0.3;
    if (r2.current) r2.current.rotation.x = t * 0.2;
    if (r3.current) r3.current.rotation.y = t * 0.25;
  });
  return (
    <>
      <mesh ref={r1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={r2} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[3.6, 0.015, 16, 100]} />
        <meshBasicMaterial color="#7b2fff" transparent opacity={0.3} />
      </mesh>
      <mesh ref={r3} rotation={[1.2, 0.5, 0]}>
        <torusGeometry args={[2.8, 0.012, 16, 100]} />
        <meshBasicMaterial color="#ff2d78" transparent opacity={0.25} />
      </mesh>
    </>
  );
}

function Particles() {
  const ref = useRef();
  const count = 300;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 25;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 25;
  }
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#00f5ff" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function TypeWriter({ words }) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? 60 : 100);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words]);

  return (
    <span>
      <span style={{ color: '#00f5ff', fontWeight: 600 }}>{text}</span>
      <span
        style={{
          color: '#00f5ff',
          animation: 'blink 1s infinite',
          marginLeft: 2,
        }}
      >
        |
      </span>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 3D Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={2} color="#7b2fff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#00f5ff" />
            <pointLight position={[0, 0, 10]} intensity={0.5} color="#ff2d78" />
            <Stars radius={120} depth={60} count={6000} factor={4} saturation={0} fade speed={0.5} />
            <AnimatedSphere />
            <OrbitRings />
            <Particles />
          </Suspense>
        </Canvas>
      </div>

      {/* Dark gradient overlay — left side for readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to right, rgba(5,8,22,0.97) 38%, rgba(5,8,22,0.55) 65%, rgba(5,8,22,0.1) 100%)',
          zIndex: 1,
        }}
      />
      {/* Bottom gradient */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '25%',
          background: 'linear-gradient(to top, #050816, transparent)',
          zIndex: 1,
        }}
      />

      {/* Hero Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 6vw',
          maxWidth: 680,
        }}
      >
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.82rem',
            color: '#00f5ff',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <span style={{ width: 36, height: 1, background: '#00f5ff', display: 'inline-block' }} />
          Hello, World! I'm
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontSize: 'clamp(3.2rem, 7vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-2px',
            marginBottom: '0.75rem',
          }}
        >
          Biswajit{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00f5ff 0%, #7b2fff 50%, #ff2d78 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Das
          </span>
        </motion.h1>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            color: '#64748b',
            marginBottom: '1.25rem',
            fontWeight: 400,
          }}
        >
          <TypeWriter
            words={[
              'Full-Stack Developer',
              'UI/UX Designer',
              '3D Web Artist',
              'React Specialist',
              'Creative Coder',
            ]}
          />
        </motion.div>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontSize: '1rem',
            color: '#475569',
            lineHeight: 1.85,
            marginBottom: '2.5rem',
            maxWidth: 480,
          }}
        >
          I craft immersive digital experiences where cutting-edge technology
          meets beautiful design. Passionate about 3D web, animations, and
          elegant code.
        </motion.p>

        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(123,47,255,0.55)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '0.85rem 2.2rem',
              background: 'linear-gradient(135deg, #7b2fff, #00f5ff)',
              borderRadius: 50,
              fontWeight: 600,
              fontSize: '0.9rem',
              color: '#fff',
              display: 'inline-block',
              letterSpacing: '0.5px',
            }}
          >
            View My Work →
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, borderColor: '#00f5ff', color: '#00f5ff' }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '0.85rem 2.2rem',
              background: 'transparent',
              border: '1.5px solid rgba(255,255,255,0.15)',
              borderRadius: 50,
              fontWeight: 600,
              fontSize: '0.9rem',
              color: '#94a3b8',
              display: 'inline-block',
              transition: 'all 0.3s',
              letterSpacing: '0.5px',
            }}
          >
            Let's Talk
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', alignItems: 'center' }}
        >
          {[
            { label: 'GitHub', icon: '⌥', href: '#' },
            { label: 'LinkedIn', icon: '◈', href: '#' },
            { label: 'Dribbble', icon: '◉', href: '#' },
            { label: 'Twitter', icon: '◎', href: '#' },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={s.label}
              whileHover={{ y: -4, scale: 1.1 }}
              style={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                color: '#475569',
                transition: 'all 0.3s',
              }}
            >
              {s.icon}
            </motion.a>
          ))}
          <span style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: '0.75rem', color: '#334155', letterSpacing: '2px' }}>
            FOLLOW ME
          </span>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <span style={{ fontSize: '0.65rem', color: '#334155', letterSpacing: '3px', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <div style={{ width: 1, height: 45, background: 'linear-gradient(#7b2fff, transparent)' }} />
      </motion.div>
    </section>
  );
}
