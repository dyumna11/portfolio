'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Mail, ArrowRight, FileText, Code2, Terminal, Layers, Database, RefreshCw, FolderGit2, Award } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';
import { resumeConfig } from '@/config/resume';

// Magnetic Button Wrapper
function MagneticButton({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.35);
    y.set((clientY - centerY) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {React.cloneElement(children as React.ReactElement<any>, {
        ref,
        className: `${(children as React.ReactElement<any>).props.className || ''} ${className}`,
      })}
    </motion.div>
  );
}

const ROLES = ["Software Engineer", "Full-Stack Developer", "Backend Developer", "Problem Solver"];

export default function Hero() {
  const [roleText, setRoleText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<'vscode' | 'terminal' | 'git' | 'docker' | 'db'>('vscode');
  const [showResumeDropdown, setShowResumeDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowResumeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setRoleText(currentRole.substring(0, charIndex - 1));
          setCharIndex(prev => prev - 1);
        }, 50);
      } else {
        setIsDeleting(false);
        setRoleIndex(prev => (prev + 1) % ROLES.length);
      }
    } else {
      if (charIndex < currentRole.length) {
        timer = setTimeout(() => {
          setRoleText(currentRole.substring(0, charIndex + 1));
          setCharIndex(prev => prev + 1);
        }, 100);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 1500);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth',
      });
    }
  };

  // Mock code inside VS Code
  const vsCodeLines = [
    "from fastapi import FastAPI, UploadFile, File",
    "from sentence_transformers import SentenceTransformer",
    "import numpy as np",
    "",
    "app = FastAPI(title='Resume Evaluation API')",
    "model = SentenceTransformer('all-MiniLM-L6-v2')",
    "",
    "@app.post('/analyze')",
    "async def analyze_resume(file: UploadFile = File(...)):",
    "    text = await parse_pdf(file)",
    "    embedding = model.encode(text).tolist()",
    "    score = calculate_ats_score(embedding)",
    "    return {",
    "        'status': 'success',",
    "        'ats_score': score,",
    "        'dimensions': len(embedding)",
    "    }"
  ];

  // Mock Terminal Lines
  const terminalLines = [
    "dyumna@macbook portfolio % uvicorn main:app --reload",
    "INFO:     Will watch for changes in: ['/Users/dyumna/portfolio']",
    "INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C)",
    "INFO:     Started reloader process [4950] using WatchFiles",
    "INFO:     Started server process [4952]",
    "INFO:     Waiting for application startup.",
    "INFO:     Application startup complete.",
    "POST /analyze HTTP/1.1 200 OK in 120ms"
  ];

  // Mock Git commits
  const gitCommits = [
    { hash: 'e92fc21', msg: 'feat: integrate LightGBM traffic spillover forecasting models', date: '10m ago' },
    { hash: 'ab94fcd', msg: 'feat: implement sentence transformers matching in resume parsing queue', date: '1h ago' },
    { hash: 'c90e3fa', msg: 'refactor: transition to Next.js 16 API endpoints', date: '5h ago' },
    { hash: 'd2105ca', msg: 'chore: setup docker-compose dev environment for databases', date: '1d ago' },
  ];

  return (
    <section id="home" className="min-h-screen relative flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background radial lighting */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left Side Copy */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold mb-6 uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span>Open to Software Engineering Internships</span>
          </motion.div>

          {/* Intro Name */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-lg md:text-xl font-bold text-zinc-400 mb-2 font-mono"
          >
            Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-sans font-extrabold text-2xl md:text-3xl">Dyumna Negi</span>
          </motion.p>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight"
          >
            I build software that <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">solves real problems.</span>
          </motion.h1>

          {/* Typing Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl font-semibold text-zinc-300 min-h-[36px] flex items-center gap-1.5 mb-6"
          >
            <span>I am a</span>
            <span className="text-white border-r-2 border-primary pr-1 font-mono tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400">
              {roleText}
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl mb-10"
          >
            I build scalable software, backend systems, and modern web applications with a strong focus on performance, clean architecture, and exceptional user experiences. I enjoy solving complex engineering problems and turning ideas into production-ready products.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <MagneticButton>
              <button
                onClick={() => scrollToSection('projects')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-[#5C4EE0] shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>

            {/* Resume Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <MagneticButton>
                <button
                  onClick={() => setShowResumeDropdown(!showResumeDropdown)}
                  className="group flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  <FileText className="h-4.5 w-4.5 text-zinc-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                  <span>Resume</span>
                </button>
              </MagneticButton>

              <AnimatePresence>
                {showResumeDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-2 w-48 rounded-xl bg-[#09090B]/90 backdrop-blur-md border border-white/10 p-1.5 shadow-2xl z-50 flex flex-col gap-1"
                  >
                    <a
                      href={resumeConfig.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowResumeDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>View Resume</span>
                    </a>
                    <a
                      href={resumeConfig.resumeUrl}
                      download={resumeConfig.downloadFilename}
                      onClick={() => setShowResumeDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Download Resume</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <MagneticButton>
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary text-sm font-semibold transition-all cursor-pointer"
              >
                <span>Contact Me</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-5 text-zinc-500"
          >
            <a href="https://github.com/dyumna11" target="_blank" rel="noreferrer" className="hover:text-white transition-all scale-100 hover:scale-110">
              <Github className="h-5.5 w-5.5" />
            </a>
            <a href="https://linkedin.com/in/dyumna-negi" target="_blank" rel="noreferrer" className="hover:text-white transition-all scale-100 hover:scale-110">
              <Linkedin className="h-5.5 w-5.5" />
            </a>
            <a href="https://leetcode.com/u/DyuNgi/" target="_blank" rel="noreferrer" className="hover:text-white transition-all flex items-center gap-1 text-xs scale-100 hover:scale-105 font-mono">
              <Award className="h-4 w-4" />
              <span>LeetCode</span>
            </a>

            <a href="mailto:dyumna.negi1@gmail.com" className="hover:text-white transition-all scale-100 hover:scale-110">
              <Mail className="h-5.5 w-5.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Side Visual (Interactive Tabbed Developer visual) */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Backlights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#6D5EF8]/8 blur-[90px] -z-10 animate-pulse" />
          <div className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full bg-accent/6 blur-[70px] -z-10" />

          {/* Developer Visual Capsule */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.3 }}
            className="w-full max-w-md glass-panel rounded-2xl overflow-hidden shadow-2xl relative border border-white/10"
          >
            {/* Header Tabs */}
            <div className="bg-black/55 px-3 py-2 border-b border-white/5 flex items-center gap-1 overflow-x-auto select-none no-scrollbar">
              <button
                onClick={() => setActiveTab('vscode')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all ${activeTab === 'vscode' ? 'bg-white/5 border border-white/5 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                <Code2 className="h-3 w-3 text-blue-400" />
                <span>VS Code</span>
              </button>
              <button
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all ${activeTab === 'terminal' ? 'bg-white/5 border border-white/5 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                <Terminal className="h-3 w-3 text-accent" />
                <span>Terminal</span>
              </button>
              <button
                onClick={() => setActiveTab('git')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all ${activeTab === 'git' ? 'bg-white/5 border border-white/5 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                <FolderGit2 className="h-3 w-3 text-purple-400" />
                <span>Git Commits</span>
              </button>
              <button
                onClick={() => setActiveTab('docker')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all ${activeTab === 'docker' ? 'bg-white/5 border border-white/5 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                <Layers className="h-3 w-3 text-blue-300" />
                <span>Docker</span>
              </button>
              <button
                onClick={() => setActiveTab('db')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all ${activeTab === 'db' ? 'bg-white/5 border border-white/5 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
              >
                <Database className="h-3 w-3 text-yellow-500" />
                <span>Database</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-5 font-mono text-[11px] leading-relaxed h-[240px] overflow-y-auto bg-black/25">
              <AnimatePresence mode="wait">
                {activeTab === 'vscode' && (
                  <motion.div
                    key="vscode"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                    className="text-zinc-300"
                  >
                    {vsCodeLines.map((line, idx) => (
                      <div key={idx} className="flex gap-4">
                        <span className="text-zinc-600 select-none text-right w-5">{idx + 1}</span>
                        <span className="whitespace-pre">
                          {line.startsWith('import') || line.startsWith('from') ? (
                            <span className="text-primary">{line}</span>
                          ) : line.startsWith('def') || line.startsWith('async def') || line.includes('return') ? (
                            <span className="text-purple-400">{line}</span>
                          ) : line.startsWith('@app') ? (
                            <span className="text-emerald-400">{line}</span>
                          ) : line.includes('model') || line.includes('embedding') ? (
                            <span className="text-accent">{line}</span>
                          ) : (
                            line
                          )}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'terminal' && (
                  <motion.div
                    key="terminal"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                    className="text-zinc-300 space-y-1.5"
                  >
                    {terminalLines.map((line, idx) => (
                      <div key={idx} className="flex gap-2.5">
                        <span className="text-zinc-600 select-none">$</span>
                        <span className={line.includes('200 OK') ? 'text-accent' : line.includes('error') ? 'text-red-400' : 'text-zinc-400'}>
                          {line}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center gap-1 text-zinc-400">
                      <span>dyumna@macbook portfolio % </span>
                      <span className="w-1.5 h-3.5 bg-accent animate-pulse inline-block" />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'git' && (
                  <motion.div
                    key="git"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4 text-zinc-400"
                  >
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-2">Recent Git Commits (branch: main)</div>
                    {gitCommits.map((commit, idx) => (
                      <div key={idx} className="flex items-start gap-3 border-l-2 border-[#6D5EF8]/30 pl-3.5 py-0.5">
                        <div className="text-primary font-bold text-[10px] bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded">
                          {commit.hash}
                        </div>
                        <div>
                          <div className="text-zinc-200 text-[10px] font-medium leading-none">{commit.msg}</div>
                          <span className="text-[9px] text-zinc-500">{commit.date}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'docker' && (
                  <motion.div
                    key="docker"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3.5 text-zinc-400 text-xs"
                  >
                    <div className="flex justify-between items-center bg-white/3 border border-white/5 p-2 rounded-lg">
                      <span className="text-blue-300 font-bold text-[10px]">CONTAINER</span>
                      <span className="text-blue-300 font-bold text-[10px]">CPU</span>
                      <span className="text-blue-300 font-bold text-[10px]">STATUS</span>
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="text-white">postgresql-prod</span>
                      <span className="font-mono text-[10px] text-zinc-500">1.2%</span>
                      <span className="text-accent text-[10px] font-bold">● ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="text-white">redis-cache</span>
                      <span className="font-mono text-[10px] text-zinc-500">0.8%</span>
                      <span className="text-accent text-[10px] font-bold">● ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="text-white">nextjs-app</span>
                      <span className="font-mono text-[10px] text-zinc-500">4.5%</span>
                      <span className="text-accent text-[10px] font-bold">● ACTIVE</span>
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="text-white">fastapi-api</span>
                      <span className="font-mono text-[10px] text-zinc-500">2.1%</span>
                      <span className="text-accent text-[10px] font-bold">● ACTIVE</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'db' && (
                  <motion.div
                    key="db"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-3 text-zinc-400"
                  >
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Prisma Database Schema</div>
                    <div className="border border-white/5 bg-white/3 p-3 rounded-xl text-[10px]">
                      <div><span className="text-primary">model</span> <span className="text-white font-bold">Medication</span> &#123;</div>
                      <div className="pl-4">id        <span className="text-zinc-500">String</span>   <span className="text-yellow-500">@id @default(uuid())</span></div>
                      <div className="pl-4">name      <span className="text-zinc-500">String</span></div>
                      <div className="pl-4">dosage    <span className="text-zinc-500">String</span></div>
                      <div className="pl-4">timing    <span className="text-zinc-500">String</span></div>
                      <div className="pl-4">isActive  <span className="text-zinc-500">Boolean</span>  <span className="text-yellow-500">@default(true)</span></div>
                      <div className="pl-4">createdAt <span className="text-zinc-500">DateTime</span> <span className="text-yellow-500">@default(now())</span></div>
                      <div>&#125;</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -top-6 -right-4 bg-[#09090B]/90 border border-white/10 glass-panel px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-lg animate-float-slow text-[10px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="font-semibold text-zinc-300">React</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="absolute bottom-[20%] -left-8 bg-[#09090B]/90 border border-white/10 glass-panel px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-lg animate-float-medium text-[10px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-semibold text-zinc-300">FastAPI</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -bottom-6 right-8 bg-[#09090B]/90 border border-white/10 glass-panel px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-lg animate-float-fast text-[10px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            <span className="font-semibold text-zinc-300">TypeScript</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
