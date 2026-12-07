import React from 'react';
import { ARTWORK_ASSETS, ERA_MILESTONES } from '../../data/cyclopsData';

interface SceneProps {
  /** Normalized progress 0..1 within the current scene */
  p: number;
  reducedMotion: boolean;
}

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOutCubic = (t: number) => {
  const c = clamp(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

/** Damped camera shake around an impact timestamp `hitAt` */
function impactShake(p: number, hitAt: number, duration = 0.08, amplitude = 1.1): { x: number; y: number } {
  const dt = p - hitAt;
  if (dt < 0 || dt > duration) return { x: 0, y: 0 };
  const decay = 1 - dt / duration;
  const x = Math.sin(dt * 320) * amplitude * decay;
  const y = Math.cos(dt * 270) * amplitude * 0.7 * decay;
  return { x, y };
}

/* ============================================================================
 * SCENE 01: COVER SPLASH — KEN BURNS PUSH-IN + OPTIC BEAM IGNITION
 * ========================================================================== */
export const SceneCoverSplash: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  const pullBack = easeInOutCubic(clamp(p / 0.75));
  const beamProgress = clamp((p - 0.22) / 0.35);
  const shake = reducedMotion ? { x: 0, y: 0 } : impactShake(p, 0.32, 0.1, 1.3);

  // Camera starts tight on visor & face, pulls back with subtle Dutch tilt
  const scale = reducedMotion ? 1.02 : 1.34 - pullBack * 0.3 + shake.x * 0.005;
  const tx = reducedMotion ? 0 : -4 + pullBack * 4 + shake.x;
  const ty = reducedMotion ? 0 : 10 - pullBack * 10 + shake.y;
  const rot = reducedMotion ? 0 : -2.2 + pullBack * 2.2;

  const titleOpacity = easeOutCubic(clamp((p - 0.12) / 0.2));
  const titleX = reducedMotion ? 0 : (1 - titleOpacity) * -32;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#122340]">
      {/* Camera Rig */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale}) rotate(${rot}deg)`,
        }}
      >
        <img
          src={ARTWORK_ASSETS.heroSplash}
          alt="Cyclops firing a crimson optic blast"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_24%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1528]/88 via-[#0B1528]/45 to-transparent" />

        {/* Animated SVG Optic Blast Flare */}
        {beamProgress > 0 && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <g opacity={Math.sin(clamp(beamProgress) * Math.PI) * 0.85}>
              <line
                x1="490"
                y1="195"
                x2={490 + beamProgress * 600}
                y2={195 + beamProgress * 155}
                stroke="#EF4444"
                strokeWidth={18 + beamProgress * 24}
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
              <line
                x1="490"
                y1="195"
                x2={490 + beamProgress * 600}
                y2={195 + beamProgress * 155}
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          </svg>
        )}
      </div>

      {/* Comic Title Slam Overlay */}
      <div
        className="absolute left-6 sm:left-10 top-8 sm:top-12 max-w-lg z-10 will-change-transform"
        style={{
          opacity: titleOpacity,
          transform: `translate3d(${titleX}px, 0, 0)`,
        }}
      >
        <div className="inline-block bg-[#F4B41A] border-[2.5px] border-[#14171F] shadow-[3px_3px_0px_#14171F] px-3 py-1 mb-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#14171F]">
            X-Men Field Dossier · Issue 01
          </span>
        </div>
        <h2 className="font-comic-display text-4xl sm:text-6xl uppercase leading-[0.95] text-white drop-shadow-[4px_4px_0px_#14171F]">
          Cyclops: Optic Force &amp; Command
        </h2>
      </div>

      {/* Comic Sound Effect Burst */}
      {p >= 0.3 && p <= 0.72 && (
        <div
          className="absolute right-8 bottom-16 z-10 pointer-events-none"
          style={{
            transform: `scale(${0.85 + Math.sin(clamp((p - 0.3) / 0.2) * Math.PI * 0.5) * 0.25}) rotate(-6deg)`,
          }}
        >
          <div className="bg-[#FEF08A] border-[3px] border-[#14171F] shadow-[4px_4px_0px_#14171F] px-4 py-1.5">
            <span className="font-comic-display text-2xl sm:text-3xl uppercase text-[#D92323]">
              KRAK-THOOM!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * SCENE 02: ORIGIN 3-PANEL COMIC PAGE WHIP-PAN TOUR
 * ========================================================================== */
export const SceneOriginTour: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  // 3-panel virtual spread: Panel 1 (0..0.32), Whip-pan to Panel 2 (0.32..0.44), Panel 2 Zoom (0.44..0.76), Pan to Panel 3 (0.76..1.0)
  let panX = 0;
  let scale = 1;
  if (!reducedMotion) {
    if (p < 0.32) {
      panX = 0;
      scale = 1 + (p / 0.32) * 0.06;
    } else if (p < 0.44) {
      const t = easeInOutCubic((p - 0.32) / 0.12);
      panX = -33.33 * t;
      scale = 1.06 - t * 0.04;
    } else if (p < 0.74) {
      panX = -33.33;
      scale = 1.02 + ((p - 0.44) / 0.3) * 0.1;
    } else if (p < 0.85) {
      const t = easeInOutCubic((p - 0.74) / 0.11);
      panX = -33.33 - 33.33 * t;
      scale = 1.12 - t * 0.1;
    } else {
      panX = -66.66;
      scale = 1.02;
    }
  } else {
    panX = p < 0.35 ? 0 : p < 0.72 ? -33.33 : -66.66;
  }

  const eyeGlow = 0.55 + Math.sin(p * Math.PI * 8) * 0.3;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F7F3E9] halftone-paper">
      {/* 300%-wide 3-Panel Comic Page Spread */}
      <div
        className="absolute inset-y-0 left-0 w-[300%] flex p-4 sm:p-6 gap-5 will-change-transform"
        style={{
          transform: `translate3d(${panX}%, 0, 0) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* PANEL 1: THE ALASKAN SKYFALL */}
        <div className="w-1/3 h-full comic-panel bg-[#122340] relative overflow-hidden flex flex-col justify-between p-6">
          <svg viewBox="0 0 640 360" className="absolute inset-0 w-full h-full">
            <rect width="640" height="360" fill="#122340" />
            {/* Mountain Peaks */}
            <polygon points="0,360 110,200 240,360" fill="#1E3A8A" stroke="#14171F" strokeWidth="3" />
            <polygon points="180,360 360,165 540,360" fill="#0F172A" stroke="#14171F" strokeWidth="3" />
            <polygon points="410,360 560,210 640,360" fill="#1E3A8A" stroke="#14171F" strokeWidth="3" />
            {/* Falling Parachute & Impact Burst */}
            <path d="M 270 75 Q 320 20 370 75 Z" fill="#F4B41A" stroke="#14171F" strokeWidth="3" />
            <line x1="275" y1="75" x2="320" y2="145" stroke="#F7F3E9" strokeWidth="2" />
            <line x1="365" y1="75" x2="320" y2="145" stroke="#F7F3E9" strokeWidth="2" />
            <circle cx="320" cy="155" r="14" fill="#D92323" stroke="#14171F" strokeWidth="2.5" />
            {/* Speed lines */}
            <line x1="210" y1="40" x2="210" y2="140" stroke="#F4B41A" strokeWidth="2" strokeDasharray="12 8" />
            <line x1="430" y1="55" x2="430" y2="165" stroke="#F4B41A" strokeWidth="2" strokeDasharray="12 8" />
          </svg>
          <div className="relative z-10 inline-block self-start comic-caption px-3 py-1.5">
            <span className="font-comic-display text-sm uppercase text-[#D92323]">Panel 01 · Alaska</span>
          </div>
          <div className="relative z-10 comic-caption p-4 max-w-md">
            <h3 className="font-comic-display text-2xl uppercase text-[#14171F]">
              The Childhood Skyfall
            </h3>
            <p className="text-xs sm:text-sm text-[#14171F]/85 mt-1">
              A sabotage plane crash damaged the region of Scott’s brain governing involuntary aperture control—leaving his optic blasts permanently active.
            </p>
          </div>
        </div>

        {/* PANEL 2: XAVIER & RUBY QUARTZ ARTWORK */}
        <div className="w-1/3 h-full comic-panel bg-[#122340] relative overflow-hidden">
          <img
            src={ARTWORK_ASSETS.originPanel}
            alt="Professor Xavier offering ruby-quartz glasses to young Scott Summers"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          {/* Subtle animated crimson eye glow overlay aligned to young Scott */}
          <div
            className="absolute right-[21%] top-[28%] w-12 h-6 rounded-full bg-[#EF4444] blur-md pointer-events-none"
            style={{ opacity: eyeGlow }}
          />
          <div className="absolute top-4 left-4 comic-caption px-3 py-1.5">
            <span className="font-comic-display text-sm uppercase text-[#D92323]">
              Panel 02 · Synthetic Ruby Quartz
            </span>
          </div>
        </div>

        {/* PANEL 3: FIRST IN THE FIELD */}
        <div className="w-1/3 h-full comic-panel bg-[#F4B41A] relative overflow-hidden flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between border-b-[2.5px] border-[#14171F] pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#14171F]">
              The X-Men #1 · 1963
            </span>
            <span className="font-mono text-xs font-bold uppercase text-[#D92323]">
              Graduate 01
            </span>
          </div>

          <div className="my-auto flex items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#122340] border-[3px] border-[#14171F] shadow-[4px_4px_0px_#14171F] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 80 80" className="w-16 h-16">
                <circle cx="40" cy="40" r="34" fill="#D92323" stroke="#F4B41A" strokeWidth="4" />
                <path d="M 22 22 L 58 58 M 58 22 L 22 58" stroke="#14171F" strokeWidth="10" strokeLinecap="square" />
              </svg>
            </div>
            <div>
              <h3 className="font-comic-display text-3xl sm:text-5xl uppercase text-[#14171F] leading-none">
                First in the Field
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#14171F] mt-2 max-w-md">
                Xavier named Scott field leader on day one—forging unstoppable discipline out of constant restraint.
              </p>
            </div>
          </div>

          <div className="border-t-[2.5px] border-[#14171F] pt-3 font-mono text-xs font-semibold text-[#14171F]">
            Control Mechanism: Resonant Ruby Quartz Shutters
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SCENE 03: NOT A HEAT LASER — BLUEPRINT SCAN + KINETIC STRIKE ANIMATION
 * ========================================================================== */
export const SceneOpticPhysics: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  const showChamber = p >= 0.44;
  const chamberBlend = easeInOutCubic(clamp((p - 0.42) / 0.14));
  const beamFire = clamp((p - 0.54) / 0.28);
  const impactDone = clamp((p - 0.7) / 0.25);
  const shake = reducedMotion ? { x: 0, y: 0 } : impactShake(p, 0.7, 0.08, 1.4);

  const blueprintScale = reducedMotion ? 1 : 1.05 + clamp(p / 0.45) * 0.15;
  const blueprintPanX = reducedMotion ? 0 : -clamp(p / 0.45) * 4;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#122340]">
      {/* Part A: Visor Blueprint Camera Scan */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          opacity: 1 - chamberBlend,
          transform: `translate3d(${blueprintPanX}%, 0, 0) scale(${blueprintScale})`,
        }}
      >
        <img
          src={ARTWORK_ASSETS.visorBlueprint}
          alt="Visor technical blueprint"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#122340]/25" />
        {/* Animated Lens Resonance Scan Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#D92323] shadow-[0_0_24px_#EF4444]"
          style={{ left: `${(p / 0.45) * 100}%` }}
        />
        <div className="absolute top-6 left-6 comic-caption px-4 py-2">
          <span className="font-comic-display text-lg uppercase text-[#D92323]">
            Myth vs. Canon Physics
          </span>
          <span className="block text-xs font-semibold text-[#14171F]">
            Temp Delta: 0.0 °C · Extradimensional Kinetic Force
          </span>
        </div>
      </div>

      {/* Part B: Animated Kinetic Ricochet Chamber */}
      {showChamber && (
        <div
          className="absolute inset-0 bg-[#0B1528] will-change-transform flex items-center justify-center p-4 sm:p-8"
          style={{
            opacity: chamberBlend,
            transform: `translate3d(${shake.x}%, ${shake.y}%, 0)`,
          }}
        >
          <svg viewBox="0 0 800 420" className="w-full h-full">
            <defs>
              <pattern id="vidPhysGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="420" fill="url(#vidPhysGrid)" />

            {/* Visor Emitter */}
            <g transform="translate(65, 195)">
              <rect x="0" y="0" width="54" height="34" fill="#F4B41A" stroke="#14171F" strokeWidth="3" />
              <rect x="20" y="8" width="34" height="18" fill="#D92323" stroke="#14171F" strokeWidth="2.5" />
              <text x="0" y="56" fill="#F4B41A" fontSize="13" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                PURE MOMENTUM
              </text>
            </g>

            {/* Angled Adamantium Deflector */}
            <polygon
              points="405,145 450,265 468,257 423,137"
              fill="#94A3B8"
              stroke="#14171F"
              strokeWidth="3"
            />

            {/* Primary Beam Segment */}
            {beamFire > 0 && (
              <>
                <line
                  x1="119"
                  y1="212"
                  x2={119 + Math.min(1, beamFire * 1.6) * 310}
                  y2="212"
                  stroke="#D92323"
                  strokeWidth="22"
                  strokeOpacity="0.35"
                />
                <line
                  x1="119"
                  y1="212"
                  x2={119 + Math.min(1, beamFire * 1.6) * 310}
                  y2="212"
                  stroke="#EF4444"
                  strokeWidth="9"
                />
                <line
                  x1="119"
                  y1="212"
                  x2={119 + Math.min(1, beamFire * 1.6) * 310}
                  y2="212"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
              </>
            )}

            {/* Ricochet Segment + Target Knockback */}
            {beamFire > 0.62 && (
              <>
                <line
                  x1="429"
                  y1="212"
                  x2={429 + clamp((beamFire - 0.62) / 0.38) * 215}
                  y2={212 - clamp((beamFire - 0.62) / 0.38) * 110}
                  stroke="#EF4444"
                  strokeWidth="8"
                />
                <line
                  x1="429"
                  y1="212"
                  x2={429 + clamp((beamFire - 0.62) / 0.38) * 215}
                  y2={212 - clamp((beamFire - 0.62) / 0.38) * 110}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                {/* Shockwave Rings at Deflector */}
                <circle
                  cx="429"
                  cy="212"
                  r={14 + impactDone * 48}
                  fill="none"
                  stroke="#F4B41A"
                  strokeWidth="3"
                  strokeOpacity={1 - impactDone}
                />
              </>
            )}

            {/* Target Armor Block Being Knocked Back (Not Melted) */}
            <g transform={`translate(${640 + impactDone * 55}, ${74 - impactDone * 20}) rotate(${impactDone * 14})`}>
              <rect x="0" y="0" width="76" height="68" fill="#E2E8F0" stroke="#14171F" strokeWidth="3" />
              <text x="38" y="40" textAnchor="middle" fill="#14171F" fontSize="16" fontWeight="700" fontFamily="Antonio, sans-serif">
                {impactDone > 0.1 ? 'KRAK!' : 'ARMOR'}
              </text>
            </g>

            {/* Comic Label */}
            <text x="429" y="310" textAnchor="middle" fill="#F7F3E9" fontSize="14" fontFamily="IBM Plex Mono, monospace">
              ELASTIC RICOCHET · ZERO THERMAL BURN
            </text>
          </svg>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * SCENE 04: THE 2-BOUNCE TRICK SHOT — TRACKING CAMERA ALONG BEAM VECTOR
 * ========================================================================== */
export const SceneRicochetGeometry: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  // Beam path points in 640x360: (62,180) -> (416,316) -> (595,247) -> (295,132)
  const shootP = clamp((p - 0.22) / 0.56);
  const seg1 = clamp(shootP / 0.35);
  const seg2 = clamp((shootP - 0.35) / 0.3);
  const seg3 = clamp((shootP - 0.65) / 0.35);

  const shake = reducedMotion ? { x: 0, y: 0 } : impactShake(p, 0.78, 0.1, 1.5);

  // Camera tracks across the Danger Room following the bounce
  let camX = 0;
  let camY = 0;
  let camScale = 1;
  if (!reducedMotion) {
    if (p < 0.25) {
      camScale = 1.24;
      camX = 12;
      camY = 0;
    } else if (p < 0.55) {
      const t = easeInOutCubic((p - 0.25) / 0.3);
      camScale = 1.24 - t * 0.08;
      camX = 12 - t * 24;
      camY = -t * 8;
    } else if (p < 0.84) {
      const t = easeInOutCubic((p - 0.55) / 0.29);
      camScale = 1.16 - t * 0.12;
      camX = -12 + t * 12;
      camY = -8 + t * 8;
    } else {
      camScale = 1.04;
    }
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B1528]">
      <div
        className="w-full h-full will-change-transform"
        style={{
          transform: `translate3d(${camX + shake.x}%, ${camY + shake.y}%, 0) scale(${camScale})`,
        }}
      >
        <svg viewBox="0 0 640 360" className="w-full h-full">
          <defs>
            <pattern id="vidDangerGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(244,180,26,0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="640" height="360" fill="url(#vidDangerGrid)" />

          {/* Reflector Plates */}
          <rect x="140" y="34" width="380" height="10" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />
          <rect x="140" y="316" width="380" height="10" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />
          <rect x="595" y="44" width="12" height="272" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />

          {/* Cover Bulkhead */}
          <rect x="330" y="202" width="22" height="68" fill="#475569" stroke="#F4B41A" strokeWidth="2" />

          {/* Aiming Blueprint Dashed Triangle */}
          <polyline
            points="62,180 416,316 595,247 295,132"
            fill="none"
            stroke="#F4B41A"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            strokeOpacity="0.45"
          />

          {/* Rear-Shielded Sentinel Target */}
          <g transform="translate(295, 132)">
            <path d="M -18 -26 A 28 28 0 0 0 -18 26" fill="none" stroke="#38BDF8" strokeWidth="4" />
            <circle
              cx="0"
              cy="0"
              r="22"
              fill={seg3 >= 0.95 ? '#D92323' : '#1E293B'}
              stroke="#F4B41A"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="0" r="8" fill={seg3 >= 0.95 ? '#FEF08A' : '#D92323'} />
            <text x="0" y="38" textAnchor="middle" fill="#F4B41A" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              SHIELDED UNIT
            </text>
          </g>

          {/* Animated Multi-Bounce Beam */}
          {seg1 > 0 && (
            <line
              x1="62"
              y1="180"
              x2={62 + seg1 * (416 - 62)}
              y2={180 + seg1 * (316 - 180)}
              stroke="#EF4444"
              strokeWidth="6"
              strokeLinecap="round"
            />
          )}
          {seg2 > 0 && (
            <>
              <circle cx="416" cy="316" r="8" fill="#FEF08A" stroke="#14171F" strokeWidth="2" />
              <line
                x1="416"
                y1="316"
                x2={416 + seg2 * (595 - 416)}
                y2={316 + seg2 * (247 - 316)}
                stroke="#EF4444"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </>
          )}
          {seg3 > 0 && (
            <>
              <circle cx="595" cy="247" r="8" fill="#FEF08A" stroke="#14171F" strokeWidth="2" />
              <line
                x1="595"
                y1="247"
                x2={595 + seg3 * (295 - 595)}
                y2={247 + seg3 * (132 - 247)}
                stroke="#EF4444"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Impact Comic Starburst */}
          {seg3 >= 0.95 && (
            <g transform="translate(295, 132)">
              <polygon
                points="0,-28 7,-11 26,-17 13,-2 29,9 11,9 17,28 1,15 -14,28 -9,9 -28,7 -12,-4 -24,-18 -6,-11"
                fill="#F4B41A"
                stroke="#14171F"
                strokeWidth="2"
              />
              <text
                x="0"
                y="-34"
                textAnchor="middle"
                fill="#FEF08A"
                fontSize="16"
                fontWeight="700"
                fontFamily="Antonio, sans-serif"
              >
                SKRAAK-PING!
              </text>
            </g>
          )}

          {/* Cyclops Silhouette */}
          <g transform="translate(38, 156)">
            <rect x="2" y="8" width="28" height="34" fill="#1E3A8A" stroke="#14171F" strokeWidth="2" />
            <circle cx="16" cy="14" r="12" fill="#1E3A8A" stroke="#14171F" strokeWidth="2" />
            <rect x="14" y="9" width="16" height="9" fill="#F4B41A" stroke="#14171F" strokeWidth="1.5" />
            <rect x="18" y="11" width="12" height="5" fill="#D92323" />
          </g>
        </svg>
      </div>

      {/* Live Aperture HUD Overlay */}
      <div className="absolute top-4 left-4 comic-caption px-3.5 py-2 z-10">
        <span className="font-mono text-xs font-bold uppercase text-[#D92323] block">
          Aperture: {p < 0.2 ? '12.0 mm → 1.2 mm' : '1.2 mm Pinpoint'}
        </span>
        <span className="font-mono text-xs text-[#14171F] tabular-nums">
          Elevation: +21° · 2-Bounce Bank Shot
        </span>
      </div>
    </div>
  );
};

/* ============================================================================
 * SCENE 05: X-MEN FIELD COMMAND — WIDESCREEN SQUAD PAN + VECTOR ORDERS
 * ========================================================================== */
export const SceneXMenCommand: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  // Smooth cinematic pan across the widescreen command splash
  const pan = easeInOutCubic(p);
  const scale = reducedMotion ? 1.02 : 1.24 - pan * 0.2;
  const tx = reducedMotion ? 0 : 7 - pan * 14;
  const ty = reducedMotion ? 0 : -4 + pan * 4;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#122340]">
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale})`,
        }}
      >
        <img
          src={ARTWORK_ASSETS.xmenCommand}
          alt="Cyclops leading Jean Grey, Wolverine, Storm, and Colossus"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/80 via-transparent to-[#0B1528]/35" />

        {/* Animated Tactical Vector Callouts Over Teammates */}
        <svg viewBox="0 0 1000 562" className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Cyclops Vector Lines */}
          {p > 0.2 && (
            <g opacity={easeOutCubic(clamp((p - 0.2) / 0.15))}>
              <line x1="485" y1="215" x2="290" y2="275" stroke="#F4B41A" strokeWidth="3" strokeDasharray="8 6" />
              <line x1="485" y1="215" x2="650" y2="335" stroke="#F4B41A" strokeWidth="3" strokeDasharray="8 6" />
              <line x1="485" y1="215" x2="735" y2="225" stroke="#F4B41A" strokeWidth="3" strokeDasharray="8 6" />
              <line x1="485" y1="215" x2="865" y2="275" stroke="#F4B41A" strokeWidth="3" strokeDasharray="8 6" />
            </g>
          )}
        </svg>
      </div>

      {/* Staggered Squad Order Callouts */}
      <div className="absolute top-5 left-5 right-5 flex flex-wrap justify-between gap-3 z-10 pointer-events-none">
        {p > 0.25 && (
          <div className="comic-caption px-3 py-1.5 text-xs font-semibold">
            <span className="font-comic-display text-sm uppercase text-[#16A34A] mr-1.5">Jean:</span>
            Telekinetic Containment Dome
          </div>
        )}
        {p > 0.42 && (
          <div className="comic-caption px-3 py-1.5 text-xs font-semibold">
            <span className="font-comic-display text-sm uppercase text-[#D92323] mr-1.5">Wolverine:</span>
            Flank &amp; Sever Relays
          </div>
        )}
        {p > 0.58 && (
          <div className="comic-caption px-3 py-1.5 text-xs font-semibold">
            <span className="font-comic-display text-sm uppercase text-[#0284C7] mr-1.5">Storm:</span>
            Overload Radar Grid
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * SCENE 06: EVOLUTION & LEGACY — RAPID ERA MONTAGE + END CARD
 * ========================================================================== */
export const SceneLegacyMontage: React.FC<SceneProps> = ({ p, reducedMotion }) => {
  // First 70% cycles through 5 eras; final 30% locks on heroic closing card
  const inEndCard = p >= 0.72;
  const eraIdx = Math.min(ERA_MILESTONES.length - 1, Math.floor((p / 0.72) * ERA_MILESTONES.length));
  const era = ERA_MILESTONES[eraIdx];
  const beatProgress = ((p / 0.72) * ERA_MILESTONES.length) % 1;
  const cardScale = reducedMotion ? 1 : inEndCard ? 1 : 0.96 + easeOutCubic(beatProgress) * 0.05;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#122340] halftone-navy flex items-center justify-center p-6 sm:p-10">
      {!inEndCard ? (
        <div
          key={era.id}
          className="w-full max-w-2xl comic-panel bg-[#F7F3E9] p-6 sm:p-8 will-change-transform"
          style={{ transform: `scale(${cardScale})` }}
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#14171F] pb-3 mb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D92323] tabular-nums">
              {era.year} · {era.issueRef}
            </span>
            <span className="font-mono text-xs font-semibold text-[#122340]">{era.rank}</span>
          </div>
          <h3 className="font-comic-display text-4xl sm:text-5xl uppercase text-[#14171F] mb-3">
            {era.eraTitle}
          </h3>
          <p className="text-sm sm:text-base text-[#14171F]/85 leading-relaxed mb-4">
            {era.summary}
          </p>
          <div className="bg-[#122340] text-[#F7F3E9] p-3.5 border-2 border-[#14171F] flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase text-[#F4B41A]">Visor Upgrade</span>
            <span className="font-mono text-xs sm:text-sm font-semibold">{era.visorModel}</span>
          </div>
        </div>
      ) : (
        <div className="text-center max-w-2xl">
          <div className="inline-block bg-[#D92323] border-[2.5px] border-[#14171F] shadow-[4px_4px_0px_#14171F] px-4 py-1.5 mb-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              End of Issue 01 · Scott Summers
            </span>
          </div>
          <h2 className="font-comic-display text-5xl sm:text-7xl uppercase text-white leading-[0.95] drop-shadow-[4px_4px_0px_#14171F]">
            First X-Man. Always On Point.
          </h2>
          <p className="text-sm sm:text-base text-[#F7F3E9]/85 mt-4 max-w-lg mx-auto">
            Scroll below to test the interactive Danger Room Visor Lab and inspect Scott’s tactical squad formations yourself.
          </p>
        </div>
      )}
    </div>
  );
};
