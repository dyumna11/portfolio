'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2 } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-primary uppercase tracking-widest mb-3"
          >
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Engineering With Precision
          </motion.h2>
        </div>

        {/* Layout Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Photograph Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl flex items-center justify-center group hover:border-primary/20 transition-colors duration-300">
              {/* Animated glass glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-white/5 to-accent/5 opacity-55" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              
              {/* Graphic code layout in backdrop */}
              <div className="absolute inset-4 opacity-10 font-mono text-[8px] overflow-hidden select-none pointer-events-none">
                {`class Developer {
  name = "Dyumna Negi";
  role = "Software Engineer";
  education = "IIIT Jabalpur";
  skills = ["Next.js", "FastAPI", "Docker", "Prisma"];
  
  solve() {
    return this.problems.map(p => this.optimize(p));
  }
}`}
              </div>

              {/* Central Vector Avatar placeholder */}
              <div className="z-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary group-hover:scale-115 transition-transform duration-300">
                  <Code2 className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white tracking-tight">Dyumna Negi</h4>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5 font-bold">Software Engineer</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography Text & Education cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 space-y-8 text-zinc-400 text-base md:text-lg leading-relaxed font-normal"
          >
            <p>
              I&apos;m a <span className="text-white font-medium">Software Engineering student</span> passionate about building scalable applications, backend systems, and developer-focused products. I enjoy solving complex algorithmic problems and turning ideas into reliable, production-ready software.
            </p>

            {/* Education grid block */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-white tracking-tight uppercase tracking-wider">Education</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3">
                  <span className="text-[10px] font-mono text-primary font-bold uppercase">Aug. 2024 - May 2028</span>
                  <h4 className="text-sm font-bold text-white tracking-tight mt-1">IIIT Jabalpur</h4>
                  <p className="text-xs text-zinc-400 mt-1.5">
                    B.Tech Electronics & Communication Engineering
                  </p>
                  <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                    CGPA: 8.6/10
                  </p>
                </div>
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3">
                  <span className="text-[10px] font-mono text-primary font-bold uppercase">Aug. 2021 - May 2024</span>
                  <h4 className="text-sm font-bold text-white tracking-tight mt-1">St. Joseph&apos;s Academy</h4>
                  <p className="text-xs text-zinc-400 mt-1.5">
                    High School (ISC - 94.75%, Top 3% of batch)
                  </p>
                  <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                    ICSE - 98.8% (City Rank 11, School 3rd)
                  </p>
                </div>
              </div>
            </div>

            {/* What I Build section */}
            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-extrabold text-white tracking-tight uppercase tracking-wider">What I Build</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3 flex items-start gap-4 hover:border-primary/20 hover:bg-white/5 transition-all duration-300">
                  <span className="text-lg font-extrabold text-primary/45 font-mono select-none">01</span>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">Full-Stack Applications</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                      React • Node.js • FastAPI • PostgreSQL
                    </p>
                  </div>
                </div>
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3 flex items-start gap-4 hover:border-primary/20 hover:bg-white/5 transition-all duration-300">
                  <span className="text-lg font-extrabold text-primary/45 font-mono select-none">02</span>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">Backend Systems</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                      REST APIs • Authentication • Databases
                    </p>
                  </div>
                </div>
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3 flex items-start gap-4 hover:border-primary/20 hover:bg-white/5 transition-all duration-300">
                  <span className="text-lg font-extrabold text-primary/45 font-mono select-none">03</span>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">Intelligent Products</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                      AI Integration • NLP • Computer Vision
                    </p>
                  </div>
                </div>
                <div className="glass-panel p-4.5 rounded-xl border border-white/5 bg-white/3 flex items-start gap-4 hover:border-primary/20 hover:bg-white/5 transition-all duration-300">
                  <span className="text-lg font-extrabold text-primary/45 font-mono select-none">04</span>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">Problem Solving</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1 font-semibold">
                      1000+ DSA Problems • Competitive Programming
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
