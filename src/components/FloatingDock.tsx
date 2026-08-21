'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Search, Award, HelpCircle } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

interface FloatingDockProps {
  onSearchClick: () => void;
}

export default function FloatingDock({ onSearchClick }: FloatingDockProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show dock only after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dockLinks = [
    { 
      name: 'GitHub', 
      icon: Github, 
      href: 'https://github.com/dyumna11', 
      color: 'hover:text-zinc-100 hover:bg-zinc-800/40' 
    },
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      href: 'https://linkedin.com/in/dyumna-negi', 
      color: 'hover:text-blue-400 hover:bg-blue-950/20' 
    },
    { 
      name: 'Email', 
      icon: Mail, 
      href: 'mailto:dyumna.negi1@gmail.com', 
      color: 'hover:text-emerald-400 hover:bg-emerald-950/20' 
    },
    { 
      name: 'LeetCode', 
      icon: Award, 
      href: 'https://leetcode.com/u/DyuNgi/', 
      color: 'hover:text-yellow-500 hover:bg-yellow-950/20' 
    },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 100, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-1/2 z-40"
        >
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-full border border-white/10 bg-[#0F0F12]/80 backdrop-blur-xl shadow-2xl">
            {dockLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -8, scale: 1.15 }}
                  className={`relative p-2.5 rounded-full text-zinc-400 border border-transparent transition-colors ${link.color}`}
                >
                  <Icon className="h-5 w-5" />
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#09090B] border border-white/10 text-[10px] text-zinc-200 opacity-0 hover:opacity-100 pointer-events-none transition-opacity font-medium whitespace-nowrap shadow-xl">
                    {link.name}
                  </span>
                </motion.a>
              );
            })}

            <div className="w-[1px] h-6 bg-white/10 mx-1" />

            {/* Command Palette Trigger in Dock */}
            <motion.button
              whileHover={{ y: -8, scale: 1.15 }}
              onClick={onSearchClick}
              className="p-2.5 rounded-full text-zinc-400 border border-transparent hover:text-primary hover:bg-[#6D5EF8]/10 transition-colors"
            >
              <Search className="h-5 w-5" />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#09090B] border border-white/10 text-[10px] text-zinc-200 pointer-events-none font-medium whitespace-nowrap shadow-xl">
                Search
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
