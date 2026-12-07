import React, { useState } from 'react';
import { Shield, Users } from 'lucide-react';
import {
  ARTWORK_ASSETS,
  LEADERSHIP_PILLARS,
  TACTICAL_SCENARIOS,
} from '../data/cyclopsData';
import { ComicArtwork } from './ComicArtwork';

export const LeadershipSection: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(TACTICAL_SCENARIOS[0].id);
  const [selectedAlly, setSelectedAlly] = useState<string | null>(null);

  const scenario =
    TACTICAL_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? TACTICAL_SCENARIOS[0];

  const handleScenarioChange = (id: string) => {
    setSelectedScenarioId(id);
    setSelectedAlly(null);
  };

  const beamPolyline = scenario.beamPath.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section id="leadership" className="py-16 md:py-24 border-b-[2.5px] border-[#14171F] bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D92323] mb-2">
            Page 04 · X-Men Field Command
          </p>
          <h2 className="font-comic-display text-4xl sm:text-5xl tracking-tight text-[#14171F] uppercase">
            Why Omega-Level Mutants Follow Cyclops
          </h2>
          <p className="text-base sm:text-lg text-[#14171F]/80 mt-3 leading-relaxed">
            Scott Summers is rarely the strongest mutant in the room. He stands beside telepathic gods, weather elementalists, and near-immortal brawlers—yet when alarms sound in Westchester or Krakoa, they wait for his word.
          </p>
        </div>

        {/* Widescreen Command Splash Illustration */}
        <div className="mb-12">
          <ComicArtwork
            src={ARTWORK_ASSETS.xmenCommand}
            alt="Widescreen comic splash panel showing Cyclops pointing a tactical vector while leading Jean Grey, Wolverine, Storm, and Colossus inside the Danger Room."
            aspectClass="aspect-[16/9]"
            captionTitle="Field Commander’s Mandate"
            caption="Cyclops reads a battlefield like a three-dimensional chessboard, turning individual powers into a single interlocking weapon."
          />
        </div>

        {/* 3 Command Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {LEADERSHIP_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="comic-panel bg-[#F7F3E9] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 pb-3 mb-4 border-b-2 border-[#14171F]">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D92323]">
                    Pillar {pillar.index}
                  </span>
                  <span className="text-xs font-medium text-[#14171F]/65">{pillar.subtitle}</span>
                </div>
                <h3 className="font-comic-display text-2xl uppercase tracking-wide text-[#14171F] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#14171F]/85 leading-relaxed">{pillar.body}</p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#14171F]/20 text-xs font-semibold text-[#122340]">
                {pillar.proof}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Danger Room Squad Formation Explorer */}
        <div className="comic-panel-dark p-5 sm:p-8 text-[#F7F3E9]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/15">
            <div>
              <div className="flex items-center gap-2 text-[#F4B41A] mb-1">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                  Interactive Tactical Playbook
                </span>
              </div>
              <h3 className="font-comic-display text-3xl uppercase tracking-wide text-white">
                Squad Coordination Under Fire
              </h3>
            </div>

            {/* Scenario Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {TACTICAL_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleScenarioChange(item.id)}
                  className={`comic-btn px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    scenario.id === item.id
                      ? 'bg-[#F4B41A] text-[#14171F]'
                      : 'bg-[#1C2D4F] text-[#F7F3E9] hover:bg-[#273E6B]'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Interactive SVG Tactical Map */}
            <div className="lg:col-span-7 bg-[#0B1528] border-2 border-[#14171F] p-3 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 text-xs font-mono text-white/70">
                <span>{scenario.threatClass}</span>
                <span className="text-[#F4B41A]">Click a teammate marker to inspect order</span>
              </div>

              <svg
                viewBox="0 0 600 330"
                className="w-full h-auto block"
                role="img"
                aria-label={`Tactical formation diagram for ${scenario.title}`}
              >
                <defs>
                  <pattern id="tacticalGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="600" height="330" fill="url(#tacticalGrid)" />

                {/* Ally Support Vectors toward Threat */}
                {scenario.allies.map((ally) => {
                  const isSelected = selectedAlly === ally.codename;
                  return (
                    <line
                      key={`vec-${ally.codename}`}
                      x1={ally.x}
                      y1={ally.y}
                      x2={scenario.threatPos.x}
                      y2={scenario.threatPos.y}
                      stroke={ally.color}
                      strokeWidth={isSelected ? '3' : '1.75'}
                      strokeDasharray="6 4"
                      strokeOpacity={isSelected ? '1' : '0.65'}
                    />
                  );
                })}

                {/* Cyclops Optic Beam Trajectory */}
                <polyline
                  points={beamPolyline}
                  fill="none"
                  stroke="#D92323"
                  strokeWidth="8"
                  strokeOpacity="0.35"
                  strokeLinejoin="round"
                />
                <polyline
                  points={beamPolyline}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Threat Node */}
                <g transform={`translate(${scenario.threatPos.x}, ${scenario.threatPos.y})`}>
                  <polygon
                    points="0,-24 22,-11 22,11 0,24 -22,11 -22,-11"
                    fill="#7F1D1D"
                    stroke="#F4B41A"
                    strokeWidth="2.5"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    HOSTILE
                  </text>
                  <text
                    x="0"
                    y="38"
                    textAnchor="middle"
                    fill="#FCA5A5"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {scenario.threatPos.label}
                  </text>
                </g>

                {/* Cyclops Command Node */}
                <g transform={`translate(${scenario.cyclopsPos.x}, ${scenario.cyclopsPos.y})`}>
                  <circle r="20" fill="#1E3A8A" stroke="#F4B41A" strokeWidth="3" />
                  <rect x="-10" y="-4" width="20" height="7" fill="#D92323" stroke="#14171F" strokeWidth="1.5" />
                  <text
                    x="0"
                    y="34"
                    textAnchor="middle"
                    fill="#F4B41A"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    CYCLOPS (LEAD)
                  </text>
                </g>

                {/* Teammate Nodes */}
                {scenario.allies.map((ally) => {
                  const isSelected = selectedAlly === ally.codename;
                  return (
                    <g
                      key={ally.codename}
                      transform={`translate(${ally.x}, ${ally.y})`}
                      onClick={() =>
                        setSelectedAlly((prev) => (prev === ally.codename ? null : ally.codename))
                      }
                      className="cursor-pointer"
                    >
                      <circle
                        r={isSelected ? '20' : '16'}
                        fill={ally.color}
                        stroke="#FFFFFF"
                        strokeWidth={isSelected ? '3' : '2'}
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fill="#14171F"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {ally.codename.slice(0, 2).toUpperCase()}
                      </text>
                      <text
                        x="0"
                        y="30"
                        textAnchor="middle"
                        fill="#F7F3E9"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {ally.codename}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: Mission Briefing & Squad Orders */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="bg-[#182B4E] border-2 border-[#14171F] p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#F4B41A]">
                  <Shield className="w-4 h-4" aria-hidden="true" />
                  <span className="font-comic-display text-xl uppercase tracking-wide">
                    Command Directive
                  </span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                  <strong className="text-[#F4B41A]">Objective:</strong> {scenario.objective}
                </p>
                <p className="text-sm text-white/90 leading-relaxed">
                  <strong className="text-[#EF4444]">Scott’s Shot:</strong> {scenario.cyclopsAction}
                </p>
                <p className="font-mono text-xs text-white/75 pt-2 border-t border-white/15">
                  Vector Note: {scenario.geometryNote}
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block font-mono text-xs uppercase tracking-widest text-white/65">
                  Assigned Squad Orders
                </span>
                {scenario.allies.map((ally) => {
                  const isHighlighted = selectedAlly === ally.codename;
                  return (
                    <button
                      key={ally.codename}
                      type="button"
                      onClick={() =>
                        setSelectedAlly((prev) => (prev === ally.codename ? null : ally.codename))
                      }
                      className={`w-full text-left p-3.5 border-2 border-[#14171F] transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#FEF08A] text-[#14171F]'
                          : 'bg-[#182B4E] text-[#F7F3E9] hover:bg-[#1E355E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-comic-display text-lg uppercase tracking-wide">
                          {ally.codename}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isHighlighted ? 'text-[#D92323] font-semibold' : 'text-[#F4B41A]'
                          }`}
                        >
                          {ally.role}
                        </span>
                      </div>
                      <p className={`text-xs leading-relaxed ${isHighlighted ? 'text-[#14171F]' : 'text-white/80'}`}>
                        {ally.order}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
