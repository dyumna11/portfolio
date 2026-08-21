'use client';

import React from 'react';
import { Mail, Award, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 z-10 relative">
        {/* Left info */}
        <div className="flex items-center gap-3">
          <span className="text-zinc-500 text-xs font-semibold tracking-wide">
            © {new Date().getFullYear()} Dyumna Negi. All rights reserved.
          </span>
        </div>

        {/* Center links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/dyumna11"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://linkedin.com/in/dyumna-negi"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>
          <a
            href="mailto:dyumna.negi1@gmail.com"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Mail className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://leetcode.com/u/DyuNgi/"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Award className="h-4.5 w-4.5" />
          </a>
        </div>

        {/* Right back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-zinc-500 hover:text-white text-xs font-semibold font-mono tracking-wide py-1 px-3.5 rounded-lg border border-white/5 bg-white/3 hover:bg-white/5 transition-all"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
