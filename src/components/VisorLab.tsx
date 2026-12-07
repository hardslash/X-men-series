import React, { useMemo, useState } from 'react';
import { Crosshair, RotateCcw, Zap } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface TargetDef {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
  shieldLeft?: boolean;
}

const TARGETS: TargetDef[] = [
  { id: 'forward', label: 'Sentinel Scout', x: 460, y: 180, radius: 22 },
  { id: 'cover', label: 'Cover Drone', x: 495, y: 258, radius: 22 },
  { id: 'rear', label: 'Shielded Unit', x: 295, y: 132, radius: 22, shieldLeft: true },
];

const BULKHEAD = { xMin: 330, xMax: 352, yMin: 202, yMax: 270 };
const ORIGIN: Point = { x: 62, y: 180 };

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  nx: number;
  ny: number;
  kind: 'reflector' | 'absorber' | 'wall';
  label: string;
}

const RANGE_SEGMENTS: Segment[] = [
  // Top reflector plate
  { x1: 140, y1: 44, x2: 520, y2: 44, nx: 0, ny: 1, kind: 'reflector', label: 'Top Reflector' },
  // Bottom reflector plate
  { x1: 140, y1: 316, x2: 520, y2: 316, nx: 0, ny: -1, kind: 'reflector', label: 'Bottom Reflector' },
  // Right adamantium wall
  { x1: 595, y1: 44, x2: 595, y2: 316, nx: -1, ny: 0, kind: 'reflector', label: 'Right Steel Wall' },
  // Left boundary behind Cyclops
  { x1: 20, y1: 20, x2: 20, y2: 340, nx: 1, ny: 0, kind: 'wall', label: 'Back Wall' },
  // Top/bottom outer bounds
  { x1: 20, y1: 20, x2: 620, y2: 20, nx: 0, ny: 1, kind: 'wall', label: 'Ceiling' },
  { x1: 20, y1: 340, x2: 620, y2: 340, nx: 0, ny: -1, kind: 'wall', label: 'Floor' },
  // Central armored cover bulkhead (absorbs shots)
  {
    x1: BULKHEAD.xMin,
    y1: BULKHEAD.yMin,
    x2: BULKHEAD.xMin,
    y2: BULKHEAD.yMax,
    nx: -1,
    ny: 0,
    kind: 'absorber',
    label: 'Cover Bulkhead',
  },
  {
    x1: BULKHEAD.xMin,
    y1: BULKHEAD.yMin,
    x2: BULKHEAD.xMax,
    y2: BULKHEAD.yMin,
    nx: 0,
    ny: -1,
    kind: 'absorber',
    label: 'Cover Bulkhead',
  },
  {
    x1: BULKHEAD.xMin,
    y1: BULKHEAD.yMax,
    x2: BULKHEAD.xMax,
    y2: BULKHEAD.yMax,
    nx: 0,
    ny: 1,
    kind: 'absorber',
    label: 'Cover Bulkhead',
  },
  {
    x1: BULKHEAD.xMax,
    y1: BULKHEAD.yMin,
    x2: BULKHEAD.xMax,
    y2: BULKHEAD.yMax,
    nx: 1,
    ny: 0,
    kind: 'absorber',
    label: 'Cover Bulkhead',
  },
];

function intersectRaySegment(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  seg: Segment
): { t: number; x: number; y: number } | null {
  const vx = seg.x2 - seg.x1;
  const vy = seg.y2 - seg.y1;
  const denom = dx * vy - dy * vx;
  if (Math.abs(denom) < 1e-6) return null;
  const qpx = seg.x1 - ox;
  const qpy = seg.y1 - oy;
  const t = (qpx * vy - qpy * vx) / denom;
  const u = (qpx * dy - qpy * dx) / denom;
  if (t > 0.5 && u >= 0 && u <= 1) {
    return { t, x: ox + t * dx, y: oy + t * dy };
  }
  return null;
}

function intersectRayCircle(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  cx: number,
  cy: number,
  r: number
): { t: number; x: number; y: number } | null {
  const fx = ox - cx;
  const fy = oy - cy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;
  const sqrtD = Math.sqrt(disc);
  const t1 = (-b - sqrtD) / 2;
  if (t1 > 0.5) {
    return { t: t1, x: ox + t1 * dx, y: oy + t1 * dy };
  }
  return null;
}

interface TraceResult {
  points: Point[];
  bounces: number;
  hitTarget: TargetDef | null;
  blockedByShield: boolean;
  impactPoint: Point;
  soundEffect: string;
}

function traceOpticBeam(angleDeg: number, apertureMm: number): TraceResult {
  const rad = (angleDeg * Math.PI) / 180;
  let ox = ORIGIN.x;
  let oy = ORIGIN.y;
  let dx = Math.cos(rad);
  let dy = Math.sin(rad);

  const points: Point[] = [{ x: ox, y: oy }];
  let bounces = 0;
  let hitTarget: TargetDef | null = null;
  let blockedByShield = false;

  // Wide aperture (> 8.5 mm) disperses instead of cleanly ricocheting
  const maxBounces = apertureMm > 8.5 ? 0 : 3;

  for (let step = 0; step <= maxBounces; step++) {
    let bestT = Infinity;
    let bestHit: { x: number; y: number; type: 'segment' | 'target'; seg?: Segment; target?: TargetDef } | null = null;

    for (const seg of RANGE_SEGMENTS) {
      const hit = intersectRaySegment(ox, oy, dx, dy, seg);
      if (hit && hit.t < bestT) {
        bestT = hit.t;
        bestHit = { x: hit.x, y: hit.y, type: 'segment', seg };
      }
    }

    for (const target of TARGETS) {
      const hit = intersectRayCircle(ox, oy, dx, dy, target.x, target.y, target.radius);
      if (hit && hit.t < bestT) {
        bestT = hit.t;
        bestHit = { x: hit.x, y: hit.y, type: 'target', target };
      }
    }

    if (!bestHit) break;

    points.push({ x: bestHit.x, y: bestHit.y });

    if (bestHit.type === 'target' && bestHit.target) {
      // Rear-shielded unit blocks shots coming from the left (dx > 0)
      if (bestHit.target.shieldLeft && dx > 0.05) {
        blockedByShield = true;
      } else {
        hitTarget = bestHit.target;
      }
      break;
    }

    if (bestHit.type === 'segment' && bestHit.seg) {
      if (bestHit.seg.kind === 'reflector' && step < maxBounces) {
        // Reflect vector: r = d - 2(d·n)n
        const dot = dx * bestHit.seg.nx + dy * bestHit.seg.ny;
        dx = dx - 2 * dot * bestHit.seg.nx;
        dy = dy - 2 * dot * bestHit.seg.ny;
        ox = bestHit.x;
        oy = bestHit.y;
        bounces += 1;
      } else {
        break;
      }
    }
  }

  const impactPoint = points[points.length - 1];
  let soundEffect = 'THWACK!';
  if (apertureMm >= 8.5) soundEffect = 'KRA-KOOM!';
  else if (hitTarget && bounces >= 2) soundEffect = 'SKRAAK-PING!';
  else if (hitTarget) soundEffect = 'KRAK-THOOM!';
  else if (blockedByShield) soundEffect = 'CLANG!';

  return { points, bounces, hitTarget, blockedByShield, impactPoint, soundEffect };
}

type PresetId = 'direct' | 'bank1' | 'bank2' | 'wide';

const PRESETS: Array<{ id: PresetId; label: string; angle: number; aperture: number; note: string }> = [
  {
    id: 'direct',
    label: 'Direct Strike',
    angle: 0,
    aperture: 2.2,
    note: 'Clean 0° trajectory punches directly into the exposed Sentinel Scout.',
  },
  {
    id: 'bank1',
    label: '1-Bounce Bank',
    angle: -39,
    aperture: 1.5,
    note: 'Bounces off the top steel reflector to drop behind the armored bulkhead.',
  },
  {
    id: 'bank2',
    label: '2-Bounce Trick',
    angle: 21,
    aperture: 1.2,
    note: 'Clears beneath the bulkhead, rebounds off floor and rear wall, and strikes behind the Shielded Unit.',
  },
  {
    id: 'wide',
    label: 'Wide Sweep',
    angle: 0,
    aperture: 11.0,
    note: 'Opens the ruby-quartz shutter wide to project a dispersed concussive wall of force.',
  },
];

export const VisorLab: React.FC = () => {
  const [aperture, setAperture] = useState<number>(1.5);
  const [angle, setAngle] = useState<number>(-39);
  const [isFiring, setIsFiring] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<PresetId | null>('bank1');

  const trace = useMemo(() => traceOpticBeam(angle, aperture), [angle, aperture]);

  // Physics calculations (purely deterministic from aperture)
  const pressureDensity = useMemo(() => {
    // Narrower aperture concentrates constant total energy into a smaller area
    const base = 185 / Math.max(0.5, aperture);
    return Math.round(base * 10) / 10;
  }, [aperture]);

  const beamStrokeWidth = Math.max(3, aperture * 2.4);

  const handlePreset = (preset: (typeof PRESETS)[number]) => {
    setAngle(preset.angle);
    setAperture(preset.aperture);
    setActivePreset(preset.id);
    setIsFiring(true);
  };

  const handleReset = () => {
    setAngle(0);
    setAperture(2.2);
    setActivePreset('direct');
    setIsFiring(false);
  };

  const pathString = trace.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  return (
    <section id="visor-lab" className="py-16 md:py-24 border-b-[2.5px] border-[#14171F] bg-[#F7F3E9] halftone-paper">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D92323] mb-2">
            Page 03 · Interactive Danger Room Simulator
          </p>
          <h2 className="font-comic-display text-4xl sm:text-5xl tracking-tight text-[#14171F] uppercase">
            Visor Aperture &amp; Ricochet Lab
          </h2>
          <p className="text-base text-[#14171F]/80 mt-2 leading-relaxed">
            Adjust Cyclops’s ruby-quartz shutter width and firing angle to see how he switches between armor-piercing precision, multi-bounce bank shots, and non-lethal crowd dispersal.
          </p>
        </div>

        {/* Preset Shot Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePreset(preset)}
              className={`comic-btn px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                activePreset === preset.id
                  ? 'bg-[#F4B41A] text-[#14171F]'
                  : 'bg-white text-[#14171F] hover:bg-[#FEF08A]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Two-Zone Sandbox Layout (65% Stage / 35% Control Deck) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Zone: Interactive Danger Room Canvas */}
          <div className="lg:col-span-8 comic-panel-dark p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/15">
              <div className="flex items-center gap-2 text-[#F7F3E9]">
                <Crosshair className="w-4 h-4 text-[#F4B41A]" aria-hidden="true" />
                <span className="font-comic-display text-lg uppercase tracking-wider">
                  Danger Room Firing Bay 04
                </span>
              </div>
              <span className="font-mono text-xs text-[#F4B41A] tabular-nums">
                {isFiring
                  ? trace.hitTarget
                    ? `Target Hit: ${trace.hitTarget.label} (${trace.bounces} ${trace.bounces === 1 ? 'bounce' : 'bounces'})`
                    : trace.blockedByShield
                      ? 'Deflected by Front Shield — Try a Bank Shot'
                      : `Beam Active · ${trace.bounces} ${trace.bounces === 1 ? 'bounce' : 'bounces'}`
                  : 'Visor Closed · Aiming Preview'}
              </span>
            </div>

            {/* Interactive SVG Firing Range */}
            <div className="relative bg-[#0B1528] border-2 border-[#14171F] overflow-hidden">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive Danger Room ricochet range showing Cyclops firing ruby-quartz optic blasts off steel reflector plates."
              >
                <defs>
                  <pattern id="dangerGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(244,180,26,0.09)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="640" height="360" fill="url(#dangerGrid)" />

                {/* Reflector Plates */}
                <g>
                  {/* Top Reflector */}
                  <rect x="140" y="34" width="380" height="10" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />
                  <text x="330" y="26" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    ADAMANTIUM REFLECTOR PLATE
                  </text>

                  {/* Bottom Reflector */}
                  <rect x="140" y="316" width="380" height="10" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />
                  <text x="330" y="344" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                    ADAMANTIUM REFLECTOR PLATE
                  </text>

                  {/* Right Wall Reflector */}
                  <rect x="595" y="44" width="12" height="272" fill="#94A3B8" stroke="#14171F" strokeWidth="2" />
                </g>

                {/* Central Armored Cover Bulkhead */}
                <g>
                  <rect
                    x={BULKHEAD.xMin}
                    y={BULKHEAD.yMin}
                    width={BULKHEAD.xMax - BULKHEAD.xMin}
                    height={BULKHEAD.yMax - BULKHEAD.yMin}
                    fill="#475569"
                    stroke="#F4B41A"
                    strokeWidth="2"
                  />
                  <text
                    x={BULKHEAD.xMin + 11}
                    y={BULKHEAD.yMax + 14}
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    COVER WALL
                  </text>
                </g>

                {/* Target Drones */}
                {TARGETS.map((target) => {
                  const isHit = isFiring && trace.hitTarget?.id === target.id;
                  return (
                    <g key={target.id} transform={`translate(${target.x}, ${target.y})`}>
                      {target.shieldLeft && (
                        <path
                          d="M -18 -26 A 28 28 0 0 0 -18 26"
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth="4"
                        />
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r={target.radius}
                        fill={isHit ? '#D92323' : '#1E293B'}
                        stroke={isHit ? '#F4B41A' : '#E2E8F0'}
                        strokeWidth="2.5"
                      />
                      <circle cx="0" cy="0" r="8" fill={isHit ? '#FEF08A' : '#D92323'} />
                      <text
                        x="0"
                        y={target.radius + 14}
                        textAnchor="middle"
                        fill={isHit ? '#F4B41A' : '#CBD5E1'}
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {target.label}
                      </text>
                    </g>
                  );
                })}

                {/* Aiming Guide or Active Optic Blast */}
                {isFiring ? (
                  <g>
                    {/* Wide Dispersion Cone when Aperture > 8.5mm */}
                    {aperture > 8.5 ? (
                      <polygon
                        points={`${ORIGIN.x},${ORIGIN.y - 6} ${trace.impactPoint.x},${trace.impactPoint.y - 62} ${trace.impactPoint.x},${trace.impactPoint.y + 62} ${ORIGIN.x},${ORIGIN.y + 6}`}
                        fill="#D92323"
                        fillOpacity="0.45"
                        stroke="#EF4444"
                        strokeWidth="2"
                      />
                    ) : null}

                    {/* Outer Crimson Aura */}
                    <path
                      d={pathString}
                      fill="none"
                      stroke="#D92323"
                      strokeWidth={beamStrokeWidth + 8}
                      strokeOpacity="0.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Core Beam */}
                    <path
                      d={pathString}
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth={beamStrokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* White-Hot Kinetic Spine */}
                    <path
                      d={pathString}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={Math.max(1.5, beamStrokeWidth * 0.3)}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Ricochet Nodes */}
                    {trace.points.slice(1, -1).map((pt, idx) => (
                      <g key={idx} transform={`translate(${pt.x}, ${pt.y})`}>
                        <circle r="7" fill="#FEF08A" stroke="#14171F" strokeWidth="2" />
                      </g>
                    ))}

                    {/* Comic Impact Starburst */}
                    <g transform={`translate(${trace.impactPoint.x}, ${trace.impactPoint.y})`}>
                      <polygon
                        points="0,-24 6,-9 22,-15 11,-2 25,8 9,8 14,24 1,13 -12,24 -8,8 -24,6 -10,-3 -20,-16 -5,-9"
                        fill="#F4B41A"
                        stroke="#14171F"
                        strokeWidth="2"
                      />
                      <text
                        x="0"
                        y="-28"
                        textAnchor="middle"
                        fill="#FEF08A"
                        fontSize="14"
                        fontWeight="700"
                        fontFamily="Antonio, sans-serif"
                      >
                        {trace.soundEffect}
                      </text>
                    </g>
                  </g>
                ) : (
                  <path
                    d={pathString}
                    fill="none"
                    stroke="#F4B41A"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeOpacity="0.7"
                  />
                )}

                {/* Cyclops Stylized Tactical Silhouette at Origin */}
                <g transform={`translate(${ORIGIN.x - 24}, ${ORIGIN.y - 24})`}>
                  <rect x="2" y="8" width="28" height="34" fill="#1E3A8A" stroke="#14171F" strokeWidth="2" />
                  <circle cx="16" cy="14" r="12" fill="#1E3A8A" stroke="#14171F" strokeWidth="2" />
                  {/* Ruby Quartz Visor */}
                  <rect x="14" y="9" width="16" height="9" fill="#F4B41A" stroke="#14171F" strokeWidth="1.5" />
                  <rect x="18" y="11" width="12" height="5" fill="#D92323" />
                </g>
              </svg>
            </div>

            {/* Bottom Live Readout Strip */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-white/15 text-[#F7F3E9]">
              <div>
                <span className="block text-[11px] font-mono uppercase text-white/60">Beam Concentration</span>
                <span className="font-mono text-base sm:text-lg font-semibold tabular-nums text-[#F4B41A]">
                  {pressureDensity} MN/m²
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-mono uppercase text-white/60">Mode Profile</span>
                <span className="font-mono text-base sm:text-lg font-semibold">
                  {aperture <= 2.5 ? 'Armor Piercing' : aperture <= 8.5 ? 'Tactical Strike' : 'Crowd Dispersal'}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-mono uppercase text-white/60">Ricochet State</span>
                <span className="font-mono text-base sm:text-lg font-semibold tabular-nums">
                  {aperture > 8.5 ? 'Dispersed' : `${trace.bounces} Reflection${trace.bounces === 1 ? '' : 's'}`}
                </span>
              </div>
            </div>
          </div>

          {/* Right Zone: Control & Concept Deck */}
          <div className="lg:col-span-4 comic-panel p-6 bg-white flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-comic-display text-2xl uppercase tracking-wide text-[#14171F]">
                  Visor Calibration Deck
                </h3>
                <p className="text-xs text-[#14171F]/70 mt-1">
                  Narrow apertures maximize penetrating pressure and allow clean wall bank shots.
                </p>
              </div>

              {/* Aperture Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="aperture-slider" className="text-sm font-semibold text-[#14171F]">
                    Shutter Aperture
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#D92323]">
                    {aperture.toFixed(1)} mm
                  </span>
                </div>
                <input
                  id="aperture-slider"
                  type="range"
                  min="0.5"
                  max="12.0"
                  step="0.1"
                  value={aperture}
                  onChange={(e) => {
                    setAperture(parseFloat(e.target.value));
                    setActivePreset(null);
                  }}
                  className="w-full comic-slider"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#14171F]/65 mt-1.5">
                  <span>0.5 mm Pinpoint</span>
                  <span>12.0 mm Wide</span>
                </div>
              </div>

              {/* Elevation Angle Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="angle-slider" className="text-sm font-semibold text-[#14171F]">
                    Elevation Angle
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#122340]">
                    {angle > 0 ? `+${angle}°` : `${angle}°`}
                  </span>
                </div>
                <input
                  id="angle-slider"
                  type="range"
                  min="-42"
                  max="42"
                  step="1"
                  value={angle}
                  onChange={(e) => {
                    setAngle(parseInt(e.target.value, 10));
                    setActivePreset(null);
                  }}
                  className="w-full comic-slider"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#14171F]/65 mt-1.5">
                  <span>-42° Upward</span>
                  <span>0° Level</span>
                  <span>+42° Downward</span>
                </div>
              </div>

              {/* Dynamic Tactical Explanation */}
              <div className="comic-caption p-3.5 text-xs sm:text-sm leading-relaxed">
                <span className="block font-comic-display text-sm uppercase tracking-wide text-[#D92323] mb-0.5">
                  Tactical Assessment
                </span>
                {activePreset
                  ? PRESETS.find((p) => p.id === activePreset)?.note
                  : aperture > 8.5
                    ? 'Wide aperture scatters kinetic force across a broad cone—ideal for knocking back an incoming wave without piercing armor.'
                    : trace.hitTarget
                      ? `Direct hit on ${trace.hitTarget.label}. Angle of incidence equals angle of reflection across ${trace.bounces} steel surface${trace.bounces === 1 ? '' : 's'}.`
                      : trace.blockedByShield
                        ? 'That unit’s forward deflector shield absorbed the beam. Try angling off the bottom plate and right wall to strike from behind.'
                        : 'Adjust angle to strike a Sentinel drone or bank around the armored bulkhead.'}
              </div>
            </div>

            {/* Plain-Language Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsFiring((prev) => !prev)}
                className={`comic-btn flex-1 px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                  isFiring ? 'bg-[#D92323] text-white' : 'bg-[#F4B41A] text-[#14171F]'
                }`}
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                {isFiring ? 'Close Visor' : 'Fire Blast'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset visor simulator"
                className="comic-btn px-4 py-2.5 text-sm font-semibold bg-[#F7F3E9] text-[#14171F] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
