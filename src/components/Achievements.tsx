'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GitMerge, GraduationCap, Trophy, Shield, Brain, Sparkles } from 'lucide-react';
import { Linkedin } from '@/components/SocialIcons';

interface Achievement {
  title: string;
  sub: string;
  desc: string;
  icon: React.ComponentType<any>;
  glowColor: string;
}

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      title: '1000+ DSA Problems Solved',
      sub: 'Problem Solving Expert',
      desc: 'Solved over 1000 algorithmic puzzles across LeetCode (Rating: 1766), Codeforces, and CodeChef (2-Star), establishing strong data structures and logic foundation.',
      icon: Code2,
      glowColor: 'group-hover:border-primary/30',
    },
    {
      title: 'Myntra WeForShe HackerRamp',
      sub: 'Top 100 Teams',
      desc: 'Selected among the Top 100 teams out of 56,000+ participants by developing an AI-powered circular fashion marketplace.',
      icon: Trophy,
      glowColor: 'group-hover:border-pink-500/30',
    },
    {
      title: 'Flipkart GridLock Round 2',
      sub: 'Hackathon Finalist',
      desc: 'Advanced to Round 2 of Flipkart GridLock (top 17% of 10,000+ teams) by developing a machine learning-based traffic prediction model.',
      icon: Shield,
      glowColor: 'group-hover:border-purple-500/30',
    },
    {
      title: 'Synclogue',
      sub: 'LinkedIn CoachIn Hackathon',
      desc: 'Developed an AI-powered burnout prediction solution as part of the LinkedIn CoachIn Hackathon.',
      icon: Brain,
      glowColor: 'group-hover:border-cyan-500/30',
    },
    {
      title: 'Amazon ML Summer School',
      sub: 'Round 2 Shortlist',
      desc: 'Shortlisted for Round 2 of Amazon ML Summer School 2026, placing in the top 23% of applicants.',
      icon: Sparkles,
      glowColor: 'group-hover:border-orange-500/30',
    },
    {
      title: 'CodeRumble 3.0',
      sub: 'Top 25',
      desc: 'Secured a Top 25 finish in an ICPC-style competitive programming contest with 250 participants.',
      icon: Code2,
      glowColor: 'group-hover:border-green-500/30',
    },
    {
      title: 'LinkedIn CoachIn Program',
      sub: 'Selected Mentee',
      desc: 'Selected as a mentee from 21,000+ applicants for the LinkedIn CoachIn Program.',
      icon: Linkedin,
      glowColor: 'group-hover:border-blue-500/30',
    },
    {
      title: 'GSSoC Contributor',
      sub: 'Open Source',
      desc: 'Contributed code enhancements and bug fixes to open-source repositories collaborating via Git workflows, pull requests, and code reviews.',
      icon: GitMerge,
      glowColor: 'group-hover:border-indigo-500/30',
    },
    {
      title: 'ICSE Board Examination',
      sub: '98.8% • City Rank 11',
      desc: 'Scored 98.8% in ICSE, securing City Rank 11 and 3rd School Topper.',
      icon: GraduationCap,
      glowColor: 'group-hover:border-yellow-500/30',
    },
    {
      title: 'ISC Board Examination',
      sub: '94.75% • Top 3%',
      desc: 'Scored 94.75% in ISC, ranking among the top 3% of the batch.',
      icon: GraduationCap,
      glowColor: 'group-hover:border-rose-500/30',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 15,
      },
    },
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-black/10">
      {/* Background glow orbs */}
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-primary/3 blur-[120px] -z-10" />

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
            Achievements
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Milestones & Recognition
          </motion.h2>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((ach) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.title}
                variants={cardVariants}
                className={`glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 card-glow ${ach.glowColor}`}
              >
                <div className="absolute top-0 right-0 -mr-6 -mt-6 w-20 h-20 rounded-full bg-white/3 group-hover:bg-white/5 transition-colors blur-lg" />

                {/* Icon */}
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:text-white transition-all text-zinc-400 w-fit mb-5">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Subtitle */}
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2 block">
                  {ach.sub}
                </span>

                {/* Title */}
                <h3 className="text-base font-bold text-white tracking-tight mb-3">
                  {ach.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-xs leading-relaxed font-normal">
                  {ach.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
