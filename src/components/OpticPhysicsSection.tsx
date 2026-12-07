import React, { useState } from 'react';
import { ARTWORK_ASSETS } from '../data/cyclopsData';
import { ComicArtwork } from './ComicArtwork';

type PhysicsMode = 'canon' | 'myth';

export const OpticPhysicsSection: React.FC = () => {
  const [mode, setMode] = useState<PhysicsMode>('canon');

  return (
    <section id="optic-physics" className="py-16 md:py-24 border-b-[2.5px] border-[#14171F] bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Kicker + Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D92323] mb-2">
              Page 02 · Optic Blast Mechanics
            </p>
            <h2 className="font-comic-display text-4xl sm:text-5xl tracking-tight text-[#14171F] uppercase">
              Not a Heat Laser: Pure Concussive Force
            </h2>
          </div>

          {/* Interactive Comparison Toggle */}
          <div
            role="tablist"
            aria-label="Optic beam physics comparison"
            className="inline-flex items-center p-1 bg-[#F7F3E9] border-2 border-[#14171F] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'canon'}
              onClick={() => setMode('canon')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'canon'
                  ? 'bg-[#D92323] text-white'
                  : 'text-[#14171F] hover:bg-[#E7E0D0]'
              }`}
            >
              Canon: Kinetic Force
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'myth'}
              onClick={() => setMode('myth')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'myth'
                  ? 'bg-[#14171F] text-[#F4B41A]'
                  : 'text-[#14171F] hover:bg-[#E7E0D0]'
              }`}
            >
              Myth: Thermal Laser
            </button>
          </div>
        </div>

        {/* 2-Column Interactive Diagram + Visor Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Interactive Physics Diagram */}
          <div className="lg:col-span-7 comic-panel p-6 sm:p-8 flex flex-col justify-between bg-[#F7F3E9] halftone-paper">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-[#14171F]">
                <span className="font-comic-display text-2xl uppercase tracking-wide text-[#14171F]">
                  {mode === 'canon'
                    ? 'Extradimensional Kinetic Impact'
                    : 'Common Misconception: Thermal Melt'}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14171F]">
                  {mode === 'canon' ? 'Temp Delta: 0.0 °C' : 'Temp Delta: +3,200 °C'}
                </span>
              </div>

              {/* Interactive SVG Physics Comparison */}
              <div className="my-6 border-2 border-[#14171F] bg-[#122340] p-4 relative overflow-hidden">
                <svg
                  viewBox="0 0 560 220"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={
                    mode === 'canon'
                      ? 'Diagram showing Cyclops firing a crimson kinetic beam that rebounds off steel and transfers concussive shockwaves without melting.'
                      : 'Diagram illustrating the incorrect heat-laser myth where a beam melts and chars armor.'
                  }
                >
                  {/* Background Grid */}
                  <defs>
                    <pattern id="physicsGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="560" height="220" fill="url(#physicsGrid)" />

                  {/* Visor Source */}
                  <g transform="translate(26, 95)">
                    <rect x="0" y="0" width="38" height="24" fill="#F4B41A" stroke="#14171F" strokeWidth="2.5" />
                    <rect x="14" y="6" width="24" height="12" fill="#D92323" stroke="#14171F" strokeWidth="2" />
                    <text x="0" y="42" fill="#F7F3E9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                      RUBY QUARTZ
                    </text>
                  </g>

                  {mode === 'canon' ? (
                    <>
                      {/* Pure Kinetic Beam + Ricochet */}
                      <line
                        x1="64"
                        y1="107"
                        x2="295"
                        y2="107"
                        stroke="#D92323"
                        strokeWidth="14"
                        strokeOpacity="0.35"
                      />
                      <line x1="64" y1="107" x2="295" y2="107" stroke="#EF4444" strokeWidth="6" />
                      <line x1="64" y1="107" x2="295" y2="107" stroke="#FFFFFF" strokeWidth="2" />

                      {/* Angled Adamantium Deflector Plate */}
                      <polygon
                        points="285,68 320,140 332,134 297,62"
                        fill="#94A3B8"
                        stroke="#14171F"
                        strokeWidth="2.5"
                      />

                      {/* Elastic Ricochet Vector */}
                      <line
                        x1="302"
                        y1="107"
                        x2="455"
                        y2="45"
                        stroke="#EF4444"
                        strokeWidth="5"
                        strokeDasharray="10 4"
                      />
                      <line x1="302" y1="107" x2="455" y2="45" stroke="#FFFFFF" strokeWidth="1.5" />

                      {/* Concentric Kinetic Shockwaves at Impact */}
                      <circle cx="302" cy="107" r="18" fill="none" stroke="#F4B41A" strokeWidth="2" />
                      <circle cx="302" cy="107" r="30" fill="none" stroke="#F4B41A" strokeWidth="1.5" strokeDasharray="4 4" />

                      {/* Target Block Being Pushed Back (Momentum Transfer) */}
                      <g transform="translate(445, 22)">
                        <rect x="0" y="0" width="52" height="46" fill="#E2E8F0" stroke="#14171F" strokeWidth="2.5" />
                        <path d="M 58 23 L 82 23 M 74 16 L 82 23 L 74 30" stroke="#F4B41A" strokeWidth="3" fill="none" />
                        <text x="26" y="27" textAnchor="middle" fill="#14171F" fontSize="11" fontWeight="700" fontFamily="Antonio, sans-serif">
                          KRAK!
                        </text>
                      </g>

                      <text x="175" y="92" textAnchor="middle" fill="#F4B41A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                        MASSLESS KINETIC VECTOR
                      </text>
                      <text x="385" y="168" fill="#F7F3E9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                        ELASTIC RICOCHET · ZERO HEAT
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Thermal Laser Myth Visualization */}
                      <line x1="64" y1="107" x2="310" y2="107" stroke="#F97316" strokeWidth="8" />
                      <line x1="64" y1="107" x2="310" y2="107" stroke="#FEF08A" strokeWidth="2.5" />

                      {/* Melting Steel Plate */}
                      <rect x="310" y="54" width="24" height="106" fill="#475569" stroke="#14171F" strokeWidth="2.5" />
                      {/* Char / Melt Hole */}
                      <ellipse cx="322" cy="107" rx="14" ry="18" fill="#EA580C" />
                      <ellipse cx="322" cy="107" rx="8" ry="10" fill="#FEF08A" />
                      <path
                        d="M 336 90 Q 360 72 375 50 M 342 107 Q 375 102 395 88"
                        stroke="#94A3B8"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="3 3"
                      />

                      <text x="180" y="92" textAnchor="middle" fill="#F97316" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                        PHOTON THERMAL EMISSION (MYTH)
                      </text>
                      <text x="355" y="138" fill="#FCA5A5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                        WOULD MELT / VAPORIZE TARGET
                      </text>
                      <text x="355" y="154" fill="#FCA5A5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                        CANNOT RICOCHET LIKE A BALL
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Explanation Copy */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {mode === 'canon' ? (
                <>
                  <div className="bg-white border-2 border-[#14171F] p-4">
                    <h3 className="font-comic-display text-lg uppercase text-[#D92323] mb-1">
                      1. How It Strikes
                    </h3>
                    <p className="text-sm text-[#14171F]/85 leading-relaxed">
                      Scott’s eyes act as living dimensional apertures fueled by ambient solar radiation. What emerges is pure concussive force—like being hit by an invisible freight train, never burned.
                    </p>
                  </div>
                  <div className="bg-white border-2 border-[#14171F] p-4">
                    <h3 className="font-comic-display text-lg uppercase text-[#122340] mb-1">
                      2. Why He Can Ricochet
                    </h3>
                    <p className="text-sm text-[#14171F]/85 leading-relaxed">
                      Because the beam carries momentum without thermal absorption, dense metals reflect it elastically. Scott can bank a shot off three surfaces to knock a weapon out of someone’s hand.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-white border-2 border-[#14171F] p-4">
                    <h3 className="font-comic-display text-lg uppercase text-[#14171F] mb-1">
                      Why People Confuse It
                    </h3>
                    <p className="text-sm text-[#14171F]/85 leading-relaxed">
                      Because the beam glows bright ruby-red and punches holes through Sentinels, casual observers assume it’s heat vision. In reality, friction against air only creates mild shockwaves.
                    </p>
                  </div>
                  <div className="bg-white border-2 border-[#14171F] p-4">
                    <h3 className="font-comic-display text-lg uppercase text-[#14171F] mb-1">
                      The Visor Proof
                    </h3>
                    <p className="text-sm text-[#14171F]/85 leading-relaxed">
                      If Cyclops emitted heat, his ruby-quartz glasses would melt onto his face within seconds. Instead, the crystal vibrates sympathetically to absorb kinetic pressure harmlessly.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Visor Technical Blueprint Artwork + Spec Table */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ComicArtwork
              src={ARTWORK_ASSETS.visorBlueprint}
              alt="Technical comic illustration of Cyclops's gold and ruby-quartz visor resting beside brass protractors and red trajectory diagrams."
              aspectClass="aspect-[4/3]"
              captionTitle="Fig. 02 — Synthetic Ruby Quartz"
              caption="Dual motorized micro-shutters inside the visor bridge let Scott modulate a beam from needle-thin armor piercing to a wide crowd-clearing wall of force."
            />

            <div className="comic-panel p-5 bg-white flex-1 flex flex-col justify-between">
              <h3 className="font-comic-display text-xl uppercase tracking-wide text-[#14171F] pb-2 border-b-2 border-[#14171F]">
                Visor Mechanical Specifications
              </h3>
              <dl className="divide-y divide-[#14171F]/15 text-sm mt-2">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="font-semibold text-[#14171F]/70">Lens Material</dt>
                  <dd className="font-mono font-semibold text-right tabular-nums">Synthetic Ruby Quartz</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="font-semibold text-[#14171F]/70">Aperture Range</dt>
                  <dd className="font-mono font-semibold text-right tabular-nums">0.5 mm – 12.0 mm</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="font-semibold text-[#14171F]/70">Actuation Controls</dt>
                  <dd className="font-mono font-semibold text-right">Temple Dial &amp; Glove Trigger</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="font-semibold text-[#14171F]/70">Recoil on User</dt>
                  <dd className="font-mono font-semibold text-right tabular-nums">0 N (Psionic Field Immunity)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
