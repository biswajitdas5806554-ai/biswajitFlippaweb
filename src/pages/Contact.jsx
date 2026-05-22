import { useRef, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';

function ContactGlobe() {
  const group = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.1;
    if (ring1.current) ring1.current.rotation.z = t * 0.2;
    if (ring2.current) ring2.current.rotation.x = t * 0.15;
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={group}>
        <mesh>
          <Sphere args={[1.5, 64, 64]}>
            <MeshDistortMaterial
              color="#ff2d78"
              distort={0.2}
              speed={1.5}
              roughness={0.2}
              metalness={0.8}
              transparent
              opacity={0.3}
            />
          </Sphere>
        </mesh>
        <mesh>
          <Sphere args={[1.55, 32, 32]}>
            <meshBasicMaterial color="#00f5ff" wireframe transparent opacity={0.1} />
          </Sphere>
        </mesh>
        <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.5, 0.025, 16, 100]} />
          <meshBasicMaterial color="#ff2d78" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ring2} rotation={[0.6, 0.3, 0]}>
          <torusGeometry args={[3, 0.015, 16, 100]} />
          <meshBasicMaterial color="#7b2fff" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

const contactLinks = [
  { icon: '✉', label: 'Email', value: 'biswajitdas@email.com', href: 'mailto:biswajitdas@email.com', color: '#00f5ff' },
  { icon: '◈', label: 'LinkedIn', value: 'linkedin.com/in/biswajit', href: 'https://linkedin.com', color: '#7b2fff' },
  { icon: '⌥', label: 'GitHub', value: 'github.com/biswajit', href: 'https://github.com', color: '#ff2d78' },
  { icon: '◉', label: 'Twitter', value: '@biswajitdev', href: 'https://twitter.com', color: '#00ff88' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 2000);
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '0.9rem 1.2rem',
    background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? '#00f5ff44' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: 10,
    color: '#e2e8f0',
    fontSize: '0.95rem',
    fontFamily: "'Space Grotesk', sans-serif",
    outline: 'none',
    transition: 'all 0.3s',
    boxShadow: focused === field ? '0 0 20px rgba(0,245,255,0.1)' : 'none',
  });

  return (
    <section
      id="contact"
      style={{
        minHeight: '100vh',
        padding: '8rem 6vw 6rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 70% 30%, rgba(255,45,120,0.06) 0%, transparent 60%)',
      }}
    >
      {/* 3D Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.7 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 55 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} intensity={1.5} color="#ff2d78" />
            <pointLight position={[-5, -5, 5]} intensity={0.8} color="#7b2fff" />
            <Stars radius={80} depth={50} count={3000} factor={3} fade speed={0.3} />
            <ContactGlobe />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to left, rgba(5,8,22,0.95) 40%, rgba(5,8,22,0.5) 100%)',
          zIndex: 1,
        }}
      />

      <div style={{ position: 'relative', zIndex: 2 }}>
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
            Get In Touch
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
              marginBottom: '0.75rem',
            }}
          >
            Let's{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #ff2d78, #7b2fff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Connect
            </span>
          </h2>
          <p style={{ color: '#475569', maxWidth: 480, lineHeight: 1.7, fontSize: '1rem' }}>
            Have a project in mind? Want to collaborate? Or just want to say hi?
            I'd love to hear from you. Let's build something amazing.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      color: '#475569',
                      marginBottom: '0.4rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="John Doe"
                    required
                    style={inputStyle('name')}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      color: '#475569',
                      marginBottom: '0.4rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    placeholder="john@example.com"
                    required
                    style={inputStyle('email')}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    color: '#475569',
                    marginBottom: '0.4rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                  placeholder="Project Collaboration"
                  required
                  style={inputStyle('subject')}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    color: '#475569',
                    marginBottom: '0.4rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  placeholder="Tell me about your project..."
                  required
                  rows={6}
                  style={{
                    ...inputStyle('message'),
                    resize: 'vertical',
                    minHeight: 140,
                  }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending || sent}
                whileHover={{ scale: 1.02, boxShadow: '0 0 35px rgba(255,45,120,0.4)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '1rem 2rem',
                  background: sent
                    ? 'linear-gradient(135deg, #00ff88, #00f5ff)'
                    : 'linear-gradient(135deg, #ff2d78, #7b2fff)',
                  border: 'none',
                  borderRadius: 50,
                  color: '#fff',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  cursor: sending || sent ? 'default' : 'pointer',
                  transition: 'all 0.3s',
                  letterSpacing: '0.5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                {sending ? (
                  <>
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                        display: 'inline-block',
                      }}
                    />
                    Sending...
                  </>
                ) : sent ? (
                  '✓ Message Sent!'
                ) : (
                  'Send Message →'
                )}
              </motion.button>
            </form>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.25rem 1.5rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid rgba(255,255,255,0.06)`,
                  borderRadius: 14,
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: `${link.color}15`,
                    border: `1px solid ${link.color}33`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.3rem',
                    color: link.color,
                    flexShrink: 0,
                  }}
                >
                  {link.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      color: '#334155',
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      fontFamily: "'Space Mono', monospace",
                      marginBottom: '0.2rem',
                    }}
                  >
                    {link.label}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 500 }}>
                    {link.value}
                  </div>
                </div>
                <span style={{ marginLeft: 'auto', color: '#334155', fontSize: '0.9rem' }}>↗</span>
              </motion.a>
            ))}

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                marginTop: '0.5rem',
                padding: '1.25rem 1.5rem',
                background: 'rgba(0,255,136,0.05)',
                border: '1px solid rgba(0,255,136,0.2)',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#00ff88',
                  boxShadow: '0 0 8px #00ff88',
                  animation: 'pulse-green 2s infinite',
                }}
              />
              <div>
                <div style={{ fontSize: '0.85rem', color: '#00ff88', fontWeight: 600 }}>
                  Available for Work
                </div>
                <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '0.15rem' }}>
                  Open to full-time & freelance opportunities
                </div>
              </div>
              <style>{`@keyframes pulse-green { 0%,100%{box-shadow:0 0 8px #00ff88} 50%{box-shadow:0 0 20px #00ff88} }`}</style>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: '5rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.8rem',
            color: '#1e293b',
            letterSpacing: '1px',
          }}
        >
          © 2024 Biswajit Das. Crafted with ♥ & Three.js
        </span>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Privacy', 'Terms', 'Sitemap'].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontSize: '0.78rem',
                color: '#1e293b',
                fontFamily: "'Space Mono', monospace",
                letterSpacing: '0.5px',
                transition: 'color 0.2s',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
