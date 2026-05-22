import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';

function Globe() {
  const meshRef = useRef();
  const wireRef = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.2;
    if (wireRef.current) wireRef.current.rotation.y = t * 0.15;
  });
  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        <mesh ref={meshRef}>
          <Sphere args={[2, 64, 64]}>
            <MeshDistortMaterial
              color="#00f5ff"
              distort={0.15}
              speed={1.5}
              roughness={0.2}
              metalness={0.7}
              transparent
              opacity={0.25}
            />
          </Sphere>
        </mesh>
        <mesh ref={wireRef}>
          <Sphere args={[2.05, 32, 32]}>
            <meshBasicMaterial color="#7b2fff" wireframe transparent opacity={0.15} />
          </Sphere>
        </mesh>
        {[0, 1, 2].map((i) => (
          <OrbitTorus key={i} radius={2.8 + i * 0.5} speed={0.2 + i * 0.1} color={['#00f5ff','#7b2fff','#ff2d78'][i]} />
        ))}
      </group>
    </Float>
  );
}

function OrbitTorus({ radius, speed, color }) {
  const ref = useRef();
  const idx = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * speed + idx.current;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
    </mesh>
  );
}

const stats = [
  { number: '3+', label: 'Years Experience' },
  { number: '50+', label: 'Projects Built' },
  { number: '30+', label: 'Happy Clients' },
  { number: '5★', label: 'Average Rating' },
];

const timeline = [
  {
    year: '2021',
    title: 'Started Coding Journey',
    desc: 'Began with HTML, CSS, JavaScript. Fell in love with front-end development.',
    color: '#00f5ff',
  },
  {
    year: '2022',
    title: 'React & Node.js',
    desc: 'Dove deep into React ecosystem. Built first full-stack applications.',
    color: '#7b2fff',
  },
  {
    year: '2023',
    title: '3D & Animation',
    desc: 'Discovered Three.js and React Three Fiber. Started crafting immersive web experiences.',
    color: '#ff2d78',
  },
  {
    year: '2024',
    title: 'Freelance & Growth',
    desc: 'Worked with global clients. Delivered 30+ successful projects.',
    color: '#00ff88',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        minHeight: '100vh',
        padding: '8rem 6vw 6rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(0,245,255,0.05) 0%, transparent 60%)',
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem' }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.8rem',
              color: '#00f5ff',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ width: 30, height: 1, background: '#00f5ff' }} />
            Who Am I
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
              lineHeight: 1.1,
            }}
          >
            About{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #7b2fff, #00f5ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Me
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
            marginBottom: '5rem',
          }}
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              style={{
                fontSize: '1.05rem',
                color: '#64748b',
                lineHeight: 1.9,
                marginBottom: '1.5rem',
              }}
            >
              I'm a{' '}
              <span style={{ color: '#00f5ff', fontWeight: 600 }}>passionate Full-Stack Developer</span>{' '}
              and{' '}
              <span style={{ color: '#7b2fff', fontWeight: 600 }}>creative designer</span> with a
              deep love for building digital experiences that feel alive. I specialize in React,
              Three.js, and modern web technologies.
            </p>
            <p
              style={{
                fontSize: '1.05rem',
                color: '#64748b',
                lineHeight: 1.9,
                marginBottom: '2rem',
              }}
            >
              When I'm not writing code, you'll find me exploring new design trends, contributing
              to open source, or experimenting with generative art. I believe great software is
              both technically excellent and beautifully designed.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {[
                { label: 'Name', value: 'Biswajit Das' },
                { label: 'Location', value: 'India 🇮🇳' },
                { label: 'Email', value: 'biswajitdas@email.com' },
                { label: 'Availability', value: 'Open to Work ✓' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '0.75rem',
                      color: '#475569',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      minWidth: 90,
                    }}
                  >
                    {item.label}:
                  </span>
                  <span style={{ color: '#94a3b8', fontSize: '0.95rem' }}>{item.value}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(0,245,255,0.3)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.8rem 2rem',
                border: '1.5px solid #00f5ff',
                borderRadius: 50,
                color: '#00f5ff',
                fontSize: '0.9rem',
                fontWeight: 600,
                background: 'rgba(0,245,255,0.05)',
                transition: 'all 0.3s',
                letterSpacing: '0.5px',
              }}
            >
              ↓ Download CV
            </motion.a>
          </motion.div>

          {/* 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ height: 420, position: 'relative' }}
          >
            <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.3} />
                <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f5ff" />
                <pointLight position={[-5, -5, -5]} intensity={0.8} color="#7b2fff" />
                <Globe />
              </Suspense>
            </Canvas>
            {/* Glow effect */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,245,255,0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1.5rem',
            marginBottom: '5rem',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              style={{
                textAlign: 'center',
                padding: '1.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s',
              }}
            >
              <div
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00f5ff, #7b2fff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '0.4rem',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                {stat.number}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#475569', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '2.5rem',
              letterSpacing: '-0.5px',
            }}
          >
            My{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #ff2d78, #7b2fff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Journey
            </span>
          </h3>
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 0,
                bottom: 0,
                width: 1,
                background: 'linear-gradient(to bottom, #7b2fff, #00f5ff, transparent)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ display: 'flex', gap: '2rem', paddingLeft: '3rem', position: 'relative' }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 12,
                      top: 8,
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: item.color,
                      boxShadow: `0 0 12px ${item.color}`,
                    }}
                  />
                  <div
                    style={{
                      padding: '1.25rem 1.5rem',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: 12,
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: '0.75rem',
                        color: item.color,
                        letterSpacing: '2px',
                      }}
                    >
                      {item.year}
                    </span>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0.25rem 0 0.5rem', color: '#e2e8f0' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
