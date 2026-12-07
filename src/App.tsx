import React from 'react';
import { ArrowUp } from 'lucide-react';
import { MotionComicPlayer } from './components/MotionComicPlayer';
import { OpticPhysicsSection } from './components/OpticPhysicsSection';
import { VisorLab } from './components/VisorLab';
import { LeadershipSection } from './components/LeadershipSection';
import { EraTimeline } from './components/EraTimeline';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#F7F3E9] text-[#14171F] flex flex-col">
      {/* Top Bar: Exact 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F3E9]/95 backdrop-blur-xs border-b-[2.5px] border-[#14171F]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element wordmark */}
          <a
            href="#top"
            className="font-comic-display text-2xl tracking-wide uppercase text-[#14171F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92323]"
          >
            Cyclops · Motion Comic
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Comic sections"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#14171F]/80"
          >
            <a
              href="#motion-comic"
              className="hover:text-[#D92323] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Video Feature
            </a>
            <a
              href="#optic-physics"
              className="hover:text-[#D92323] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Optic Physics
            </a>
            <a
              href="#visor-lab"
              className="hover:text-[#D92323] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Visor Lab
            </a>
            <a
              href="#leadership"
              className="hover:text-[#D92323] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Leadership
            </a>
            <a
              href="#eras"
              className="hover:text-[#D92323] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Eras
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <a
              href="#visor-lab"
              className="comic-btn inline-flex items-center gap-2 bg-[#D92323] text-white px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Test Visor Lab
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Centerpiece: Dynamic Motion Comic Video Player */}
        <MotionComicPlayer />

        {/* Interactive Bonus Reference & Sandboxes Below the Video */}
        <OpticPhysicsSection />
        <VisorLab />
        <LeadershipSection />
        <EraTimeline />
      </main>

      {/* Clean Editorial Comic Footer */}
      <footer className="bg-[#122340] text-[#F7F3E9] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-comic-display text-2xl uppercase tracking-wide text-[#F4B41A]">
              Cyclops · Optic Force &amp; Command
            </p>
            <p className="text-xs sm:text-sm text-[#F7F3E9]/75 mt-1 max-w-xl">
              An interactive motion-comic video explainer celebrating Scott Summers—first graduate of Xavier’s School and field commander of the X-Men.
            </p>
          </div>
          <a
            href="#top"
            className="comic-btn inline-flex items-center gap-2 bg-[#F4B41A] text-[#14171F] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            Back to Video
          </a>
        </div>
      </footer>
    </div>
  );
}
