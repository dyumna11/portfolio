'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Code, GitMerge, ExternalLink } from 'lucide-react';
import { Github } from '@/components/SocialIcons';

interface CountUpProps {
  end: number;
  duration?: number;
}

function AnimatedCounter({ end, duration = 1 }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const totalFrames = 60 * duration;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const val = Math.floor(end * (progress * (2 - progress)));
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(val);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function CodingProfiles() {
  const [stats, setStats] = useState({
    leetcode: { easy: 120, medium: 288, hard: 51, rating: 1766, solved: 1000 },
    github: { commits: 500, repos: 28 },
    codeforces: { rating: 1108, rank: 'Newbie', solved: 250 },
    codechef: { rating: 1490, stars: 2, rank: 'Top 15%', solved: 250 }
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/coding-stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error('Failed to fetch coding stats:', err);
      }
    }
    fetchStats();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="profiles" className="py-24 relative overflow-hidden bg-[#0A0A0C]/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold text-primary uppercase tracking-widest mb-3"
            >
              Coding Profiles
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            >
              Competitive Analysis & Activity
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary w-fit h-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs md:text-sm font-bold tracking-wide font-mono">
              <AnimatedCounter end={stats.leetcode.solved + stats.codeforces.solved + stats.codechef.solved} />+ DSA Problems Solved
            </span>
          </motion.div>
        </div>

        {/* Profiles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* LeetCode widget */}
          <motion.div
            variants={itemVariants}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-[#6D5EF8]/30 card-glow transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
                    <Code className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">LeetCode</h3>
                    <p className="text-[10px] text-zinc-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/DyuNgi/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Progress representation */}
              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div className="bg-white/3 border border-white/5 p-3 rounded-xl">
                  <div className="text-lg font-bold text-emerald-400 font-mono">
                    <AnimatedCounter end={stats.leetcode.easy} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold mt-1">Easy</div>
                </div>
                <div className="bg-white/3 border border-white/5 p-3 rounded-xl">
                  <div className="text-lg font-bold text-yellow-400 font-mono">
                    <AnimatedCounter end={stats.leetcode.medium} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold mt-1">Medium</div>
                </div>
                <div className="bg-white/3 border border-white/5 p-3 rounded-xl">
                  <div className="text-lg font-bold text-rose-400 font-mono">
                    <AnimatedCounter end={stats.leetcode.hard} />
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold mt-1">Hard</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-t border-white/5 pt-4">
              <span>Rating: <strong className="text-zinc-200">{stats.leetcode.rating}</strong></span>
              <span>Solved: <strong className="text-zinc-200">{stats.leetcode.solved} Problems</strong></span>
            </div>
          </motion.div>

          {/* GitHub widget */}
          <motion.div
            variants={itemVariants}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-[#6D5EF8]/30 card-glow transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-zinc-800/60 border border-white/10 text-white">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">GitHub</h3>
                    <p className="text-[10px] text-zinc-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://github.com/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* GitHub contribution mini graph mockup */}
              <div className="mb-6 flex gap-1 justify-between overflow-x-auto py-2">
                {Array.from({ length: 24 }).map((_, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-1.5 flex-shrink-0">
                    {Array.from({ length: 4 }).map((_, rowIdx) => {
                      const intensities = ['bg-zinc-900 border-zinc-800/40', 'bg-emerald-950 border-emerald-900/10', 'bg-emerald-800 border-emerald-700/10', 'bg-emerald-500 border-emerald-400/10'];
                      // Deterministic hash based on index to avoid hydration mismatch
                      const val = (colIdx * 31 + rowIdx * 17) % 7;
                      const intensity = val === 0 ? intensities[3] : val < 3 ? intensities[2] : val < 5 ? intensities[1] : intensities[0];
                      return (
                        <div
                          key={rowIdx}
                          className={`w-3.5 h-3.5 rounded-[3px] border ${intensity} transition-colors`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-t border-white/5 pt-4">
              <span>Contributions (1y): <strong className="text-zinc-200"><AnimatedCounter end={stats.github.commits} /></strong></span>
              <span>Repositories: <strong className="text-zinc-200"><AnimatedCounter end={stats.github.repos} /></strong></span>
            </div>
          </motion.div>

          {/* Codeforces widget */}
          <motion.div
            variants={itemVariants}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-[#6D5EF8]/30 card-glow transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">Codeforces</h3>
                    <p className="text-[10px] text-zinc-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://codeforces.com/profile/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Sparkline curve mockup */}
              <div className="h-16 flex items-end mb-6 border-b border-white/5 relative">
                {/* SVG Rating Sparkline */}
                <svg className="w-full h-full text-blue-500 opacity-60" viewBox="0 0 200 60">
                  <path
                    d="M 0,55 L 20,52 L 40,40 L 60,45 L 80,30 L 100,35 L 120,20 L 140,28 L 160,15 L 180,22 L 200,10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="200" cy="10" r="3.5" className="fill-blue-400 stroke-[#09090B] stroke-2 animate-ping" />
                  <circle cx="200" cy="10" r="3.5" className="fill-blue-400 stroke-[#09090B] stroke-2" />
                </svg>
                <div className="absolute top-1 right-2 text-[8px] font-bold text-blue-400 bg-blue-950/45 px-1 py-0.5 rounded uppercase font-mono">
                  Rating Up
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-t border-white/5 pt-4">
              <span>Rating: <strong className="text-zinc-200">{stats.codeforces.rating} ({stats.codeforces.rank})</strong></span>
              <span>Solved: <strong className="text-zinc-200"><AnimatedCounter end={stats.codeforces.solved} />+</strong></span>
            </div>
          </motion.div>

          {/* CodeChef widget */}
          <motion.div
            variants={itemVariants}
            className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-[#6D5EF8]/30 card-glow transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                    <GitMerge className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">CodeChef</h3>
                    <p className="text-[10px] text-zinc-500 font-mono">@dyumna11</p>
                  </div>
                </div>
                <a
                  href="https://www.codechef.com/users/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white border border-white/5 hover:border-white/10 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {/* Star icons display */}
              <div className="flex items-center justify-center gap-2 mb-6 py-2">
                {Array.from({ length: stats.codechef.stars }).map((_, idx) => (
                  <motion.div
                    key={`yellow-${idx}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 * idx, type: 'spring' }}
                    className="w-10 h-10 rounded-full border border-yellow-500/30 bg-yellow-500/10 flex items-center justify-center text-yellow-400 font-bold"
                  >
                    ★
                  </motion.div>
                ))}
                {Array.from({ length: Math.max(0, 5 - stats.codechef.stars) }).map((_, idx) => (
                  <div key={`gray-${idx}`} className="w-10 h-10 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-600 font-bold">
                    ★
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-t border-white/5 pt-4">
              <span>Rating: <strong className="text-zinc-200">{stats.codechef.rating} ({stats.codechef.stars} Star)</strong></span>
              <span>Solved: <strong className="text-zinc-200"><AnimatedCounter end={stats.codechef.solved} />+</strong></span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
