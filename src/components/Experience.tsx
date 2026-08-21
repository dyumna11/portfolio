'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, Code, Users, Star, Brain, FileText } from 'lucide-react';

interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  icon: React.ComponentType<any>;
  description: string[];
  skills: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: 'Software Developer',
      organization: 'Myntra HackerRamp 2026',
      duration: 'Jul. 2026 –',
      icon: Code,
      description: [
        'Implemented core backend and frontend features for an AI-powered circular fashion marketplace, including one-click resale listings through automated retrieval of purchase history and product metadata.',
        'Developed components of a multi-stage AI product verification pipeline using catalog matching, OCR, and color validation, integrating backend APIs to support automated verification.'
      ],
      skills: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'YOLOv8', 'DINOv2', 'OpenCV', 'EasyOCR'],
    },

    {
      role: 'Software Developer',
      organization: 'Flipkart GridLock Hackathon',
      duration: 'Jun. 2026',
      icon: Code,
      description: [
        'Engineered an AI-driven parking intelligence and predictive analytics platform, processing 25K+ parking violation records using Python and Pandas.',
        'Developed a LightGBM-based machine learning pipeline for hotspot prediction, achieving 83% accuracy, and implemented graph-based congestion analysis using NetworkX for data-driven parking enforcement.'
      ],
      skills: ['Python', 'Pandas', 'LightGBM', 'NetworkX', 'Machine Learning'],
    },

    {
      role: 'Research Co-Author',
      organization: 'VCG Signal Compression',
      duration: 'Under Review',
      icon: FileText,
      description: [
        'Co-authored a research manuscript on VCG signal compression using low-rank matrix completion and Singular Value Thresholding (SVT).',
        'Implemented Python pipelines for R-peak detection, heartbeat normalization, and signal reconstruction.'
      ],
      skills: ['Python', 'Signal Processing', 'Matrix Completion', 'SVT'],
    },

    {
      role: 'Open Source Contributor',
      organization: 'GSSoC',
      duration: 'Oct. 2024 - Present',
      icon: GitPullRequest,
      description: [
        'Contributed code enhancements and bug fixes to open-source projects through Git-based workflows, pull requests, and code reviews.'
      ],
      skills: ['Git', 'GitHub', 'Open Source', 'Code Review'],
    },

    {
      role: 'Mentee',
      organization: 'LinkedIn CoachIn Program',
      duration: 'Sep. 2024 - Present',
      icon: Users,
      description: [
        'Participated in a structured mentorship program focused on software development, problem solving, and professional growth.'
      ],
      skills: ['C++', 'Data Structures', 'Algorithms', 'Problem Solving'],
    },

    {
      role: 'Hackathon Participant',
      organization: 'LinkedIn CoachIn Hackathon — Synclogue',
      duration: '2026',
      icon: Brain,
      description: [
        'Developed Synclogue, an AI-powered solution focused on burnout prediction and workplace well-being.'
      ],
      skills: ['Python', 'Machine Learning', 'Data Analysis'],
    },
  ];
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#6D5EF8]/3 blur-[130px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Experience
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            My Engineering Experience
          </motion.h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/10 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[53px] md:-left-[69px] top-1.5 flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-[#09090B] text-zinc-400 group hover:border-primary hover:text-primary transition-all duration-300">
                  <Icon className="h-4.5 w-4.5" />
                  <span className="absolute inset-0 rounded-full bg-primary/10 scale-0 group-hover:scale-100 transition-transform duration-300" />
                </span>

                {/* Experience Card */}
                <div className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden group card-glow hover:border-primary/20 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-primary">
                        {exp.organization}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-zinc-500 font-medium md:text-right">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Bullet points */}
                  <ul className="list-disc list-inside space-y-2.5 text-zinc-400 text-sm leading-relaxed mb-6 font-normal">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className="marker:text-primary">
                        <span className="ml-1">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-[10px] font-semibold text-zinc-300 bg-white/5 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
