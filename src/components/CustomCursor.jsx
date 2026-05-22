import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const trailConfig = { damping: 40, stiffness: 150 };

  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);
  const springTrailX = useSpring(trailX, trailConfig);
  const springTrailY = useSpring(trailY, trailConfig);

  const isHovering = useRef(false);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 6);
      cursorY.set(e.clientY - 6);
      trailX.set(e.clientX - 20);
      trailY.set(e.clientY - 20);
    };

    const handleHoverIn = () => { isHovering.current = true; };
    const handleHoverOut = () => { isHovering.current = false; };

    document.addEventListener('mousemove', moveCursor);
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', handleHoverIn);
      el.addEventListener('mouseleave', handleHoverOut);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY, trailX, trailY]);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: '#00f5ff',
          pointerEvents: 'none',
          zIndex: 99999,
          x: springX,
          y: springY,
          mixBlendMode: 'difference',
        }}
      />
      {/* Trail ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(0, 245, 255, 0.5)',
          pointerEvents: 'none',
          zIndex: 99998,
          x: springTrailX,
          y: springTrailY,
        }}
      />
    </>
  );
}
