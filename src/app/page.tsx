'use client';

import React, { useState } from 'react';
import GridBackground from '@/components/GridBackground';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import CommandPalette from '@/components/CommandPalette';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import CodingProfiles from '@/components/CodingProfiles';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import FloatingDock from '@/components/FloatingDock';

export default function Home() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
      {/* Background & Overlays */}
      <GridBackground />
      <CustomCursor />
      <ScrollProgress />
      
      {/* Search Command Palette Overlay */}
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        setIsOpen={setIsCommandPaletteOpen} 
      />

      {/* Navigation Headers & Docks */}
      <Navbar onSearchClick={() => setIsCommandPaletteOpen(true)} />
      <FloatingDock onSearchClick={() => setIsCommandPaletteOpen(true)} />

      {/* Content Layout */}
      <main className="max-w-7xl mx-auto relative z-10 px-6 flex flex-col gap-2">
        <Hero />
        <StatsStrip />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>

      {/* Footer & Back to top button */}
      <Footer />
      <BackToTop />
    </div>
  );
}
