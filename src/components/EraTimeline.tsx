import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ERA_MILESTONES } from '../data/cyclopsData';

export const EraTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentEra = ERA_MILESTONES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : ERA_MILESTONES.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < ERA_MILESTONES.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="eras" className="py-16 md:py-24 bg-[#F7F3E9] halftone-paper border-b-[2.5px] border-[#14171F]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D92323] mb-2">
              Page 05 · Six Decades of Command
            </p>
            <h2 className="font-comic-display text-4xl sm:text-5xl tracking-tight text-[#14171F] uppercase">
              Evolution of a Field Leader
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous era"
              className="comic-btn bg-white px-3 py-2 text-[#14171F] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs font-semibold px-2 tabular-nums">
              {activeIndex + 1} / {ERA_MILESTONES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next era"
              className="comic-btn bg-white px-3 py-2 text-[#14171F] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Era Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {ERA_MILESTONES.map((era, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`comic-btn p-3.5 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#122340] text-white'
                    : 'bg-white text-[#14171F] hover:bg-[#FEF08A]'
                }`}
              >
                <span
                  className={`block font-mono text-xs font-semibold tabular-nums ${
                    isActive ? 'text-[#F4B41A]' : 'text-[#D92323]'
                  }`}
                >
                  {era.year}
                </span>
                <span className="block font-comic-display text-lg uppercase tracking-wide mt-0.5 truncate">
                  {era.eraTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Era Comic Dossier Card */}
        <div className="comic-panel bg-white p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#14171F]/70 mb-3">
                <span className="font-semibold text-[#D92323]">{currentEra.issueRef}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{currentEra.year}</span>
                <span aria-hidden="true">·</span>
                <span>{currentEra.rank}</span>
              </div>

              <h3 className="font-comic-display text-3xl sm:text-4xl uppercase tracking-tight text-[#14171F] mb-4">
                {currentEra.eraTitle}
              </h3>

              <p className="text-base text-[#14171F]/85 leading-relaxed mb-6">
                {currentEra.summary}
              </p>

              <div className="comic-caption p-4">
                <span className="block font-comic-display text-sm uppercase tracking-wide text-[#D92323] mb-1">
                  Command Principle
                </span>
                <p className="text-sm font-medium text-[#14171F] leading-relaxed">
                  {currentEra.leadershipLesson}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F7F3E9] border-2 border-[#14171F] p-5 sm:p-6 space-y-5">
              <div>
                <span className="block font-mono text-xs uppercase tracking-wider text-[#14171F]/65 mb-1">
                  Visor Hardware
                </span>
                <p className="font-comic-display text-2xl uppercase text-[#122340]">
                  {currentEra.visorModel}
                </p>
              </div>

              <div className="pt-4 border-t border-[#14171F]/20">
                <span className="block font-mono text-xs uppercase tracking-wider text-[#14171F]/65 mb-1">
                  Defining Moment
                </span>
                <p className="text-sm text-[#14171F]/90 leading-relaxed">
                  {currentEra.keyMoment}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
