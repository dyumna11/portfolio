'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function GridBackground() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out mouse tracking
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      // Shift values slightly to create a subtle parallax centering effect
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      mouseX.set(x * 0.08);
      mouseY.set(y * 0.08);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-50 w-full h-full bg-[#09090B] overflow-hidden pointer-events-none">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-70" />

      {/* Radial fade out grid around center */}
      <div className="absolute inset-0 grid-glow" />

      {/* Floating Ambient Glowing Orbs */}
      <motion.div 
        style={{ x: springX, y: springY }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[130px] opacity-40 pointer-events-none animate-float-slow"
      />
      <motion.div 
        style={{ x: springX, y: springY }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/8 blur-[150px] opacity-30 pointer-events-none animate-float-medium"
      />
      <motion.div 
        style={{ x: springX, y: springY }}
        className="absolute top-[30%] right-[15%] w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[120px] opacity-35 pointer-events-none animate-float-fast"
      />
    </div>
  );
}
