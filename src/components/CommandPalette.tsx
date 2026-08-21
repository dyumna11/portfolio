'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Cpu, Briefcase, FolderGit2, Award, Mail, FileText, ExternalLink, Terminal } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function CommandPalette({ isOpen, setIsOpen }: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const items = [
    { name: 'Home', icon: Home, action: () => scrollToSection('home'), category: 'Navigation' },
    { name: 'About', icon: User, action: () => scrollToSection('about'), category: 'Navigation' },
    { name: 'Skills', icon: Cpu, action: () => scrollToSection('skills'), category: 'Navigation' },
    { name: 'Experience', icon: Briefcase, action: () => scrollToSection('experience'), category: 'Navigation' },
    { name: 'Projects', icon: FolderGit2, action: () => scrollToSection('projects'), category: 'Navigation' },
    { name: 'Achievements', icon: Award, action: () => scrollToSection('achievements'), category: 'Navigation' },
    { name: 'Contact', icon: Mail, action: () => scrollToSection('contact'), category: 'Navigation' },
    { name: 'Download Resume', icon: FileText, action: () => handleResumeDownload(), category: 'Actions' },
    { name: 'GitHub Profile', icon: ExternalLink, action: () => window.open('https://github.com/dyumna11', '_blank'), category: 'Social' },
    { name: 'LinkedIn Profile', icon: ExternalLink, action: () => window.open('https://linkedin.com/in/dyumna-negi', '_blank'), category: 'Social' },
  ];

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[activeIndex]) {
          filteredItems[activeIndex].action();
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, filteredItems, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeDownload = () => {
    // Mock resume download - opens in new window
    window.open('#', '_blank');
  };

  // Close when clicking backdrop
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            ref={containerRef}
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#0F0F12]/80 backdrop-blur-2xl shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center border-b border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 text-zinc-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search command palette..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setActiveIndex(0);
                }}
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-400 font-mono">ESC</span>
            </div>

            {/* List */}
            <div className="max-h-[300px] overflow-y-auto p-2">
              {filteredItems.length > 0 ? (
                <div>
                  {filteredItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={item.name}
                        onClick={() => {
                          item.action();
                          setIsOpen(false);
                        }}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 cursor-pointer transition-all duration-150 ${
                          isActive ? 'bg-[#6D5EF8]/20 text-white' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-primary' : 'text-zinc-500'}`} />
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-zinc-500 font-mono">{item.category}</span>
                          {isActive && <Terminal className="h-3 w-3 text-primary animate-pulse" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No actions or pages match your query.
                </div>
              )}
            </div>

            {/* Keyboard instructions footer */}
            <div className="flex items-center justify-between border-t border-white/5 bg-[#0A0A0C]/50 px-4 py-2 text-[10px] text-zinc-500 font-mono">
              <div className="flex items-center gap-2">
                <span>↑↓ navigate</span>
                <span>•</span>
                <span>enter select</span>
              </div>
              <div>
                <span>Ctrl + K to toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
