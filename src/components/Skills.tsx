'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Server, Database, BrainCircuit, BookOpen, Settings, Wrench } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  skills: string[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: Terminal,
      skills: ['C++', 'Java', 'Python', 'SQL', 'JavaScript'],
    },
    {
      title: 'Core CS Fundamentals',
      icon: BookOpen,
      skills: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Database Management Systems',
        'Software Architecture',
        'Concurrent Programming',
      ],
    },
    {
      title: 'Frameworks & Technologies',
      icon: Layout,
      skills: [
        'React.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'FastAPI',
        'Supabase',
        'REST APIs',
        'JWT Authentication',
        'OpenCV',
      ],
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL'],
    },
    {
      title: 'Developer Tools',
      icon: Settings,
      skills: ['Git', 'GitHub', 'VS Code', 'Linux'],
    },
    {
      title: 'Tools & Other',
      icon: Wrench,
      skills: ['Postman', 'Figma'],
    },
    {
      title: 'Machine Learning',
      icon: BrainCircuit,
      skills: [
        'YOLOv8',
        'DINOv2',
        'Sentence Transformers',
        'Scikit-Learn',
        'LightGBM',
        'Pandas',
        'NumPy',
      ],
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
    hidden: { opacity: 0, y: 30 },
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
    <section id="skills" className="py-24 relative overflow-hidden bg-black/10">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/3 blur-[120px] -z-10" />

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
            Skills
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            My Technical Arsenal
          </motion.h2>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/20 card-glow transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:border-primary/20 transition-all text-zinc-400 group-hover:text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Badges list */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 bg-white/5 border border-white/5 hover:border-primary/30 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
