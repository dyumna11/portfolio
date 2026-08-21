'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, BookOpen, FolderGit2, Award, Users } from 'lucide-react';

interface StatProps {
  label: string;
  value: number;
  suffix: string;
  isStringVal?: string; // If value is non-numeric (e.g. "Top 100" or "Active")
  icon: React.ComponentType<any>;
  delay: number;
}

function StatItem({ label, value, suffix, isStringVal, icon: Icon, delay }: StatProps) {
  const [currentVal, setCurrentVal] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || isStringVal) return;
    
    let start = 0;
    const end = value;
    if (start === end) {
      setCurrentVal(end);
      return;
    }

    const duration = 1.2;
    const totalFrames = 60 * duration;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const current = Math.floor(end * (progress * (2 - progress)));
      
      if (frame >= totalFrames) {
        setCurrentVal(end);
        clearInterval(counter);
      } else {
        setCurrentVal(current);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value, isStringVal]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex items-center gap-4 py-4 px-6 border-r last:border-r-0 border-white/5 md:justify-center"
    >
      <div className="p-2 rounded-xl bg-white/5 border border-white/5 text-zinc-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xl md:text-2xl font-extrabold text-white tracking-tight flex items-baseline gap-0.5 font-mono">
          {isStringVal ? (
            <span>{isStringVal}</span>
          ) : (
            <>
              <span>{currentVal === 0 && value > 0 ? '0' : currentVal}</span>
              <span className="text-primary font-bold text-lg">{suffix}</span>
            </>
          )}
        </div>
        <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export default function StatsStrip() {
  const stats = [
    { label: 'DSA Solved', value: 1000, suffix: '+', icon: Code2, delay: 0.1 },
    { label: 'CGPA', value: 8, suffix: '.6', icon: BookOpen, delay: 0.2 },
    { label: 'Projects Built', value: 15, suffix: '+', icon: FolderGit2, delay: 0.3 },
    { label: 'Myntra HackerRamp', value: 0, suffix: '', isStringVal: 'Top 100', icon: Award, delay: 0.4 },
    { label: 'Open Source', value: 0, suffix: '', isStringVal: 'Contributor', icon: Users, delay: 0.5 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 w-full -mt-4 mb-16 relative z-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden bg-black/45">
        {stats.map((stat, idx) => (
          <StatItem key={idx} {...stat} />
        ))}
      </div>
    </div>
  );
}
