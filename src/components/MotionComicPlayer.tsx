import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TOTAL_VIDEO_SECONDS, VIDEO_SCENES, VideoSceneDef } from '../data/videoScenes';
import { comicAudio } from '../utils/comicAudio';
import { ComicTransitionLayer } from './video/ComicTransitionLayer';
import {
  SceneCoverSplash,
  SceneLegacyMontage,
  SceneOpticPhysics,
  SceneOriginTour,
  SceneRicochetGeometry,
  SceneXMenCommand,
} from './video/VideoScenes';

function formatTimecode(sec: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_VIDEO_SECONDS, sec));
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MotionComicPlayer: React.FC = () => {
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [currentTime, setCurrentTime] = useState<number>(prefersReducedMotion ? 2.5 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const [speed, setSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const prevSceneIdRef = useRef<string>(VIDEO_SCENES[0].id);
  const firedCuesRef = useRef<Set<string>>(new Set());

  // Determine active scene and normalized local progress 0..1
  const { activeScene, localProgress, transitionProgress } = useMemo(() => {
    const found =
      VIDEO_SCENES.find((s) => currentTime >= s.startSec && currentTime < s.endSec) ??
      VIDEO_SCENES[VIDEO_SCENES.length - 1];
    const span = found.endSec - found.startSec;
    const lp = Math.max(0, Math.min(1, (currentTime - found.startSec) / span));

    // Transition window covers the first 0.72 seconds of each scene (except at t=0 initial load)
    const elapsedInScene = currentTime - found.startSec;
    const tp = currentTime > 0.05 && elapsedInScene < 0.72 ? elapsedInScene / 0.72 : 1;

    return { activeScene: found, localProgress: lp, transitionProgress: tp };
  }, [currentTime]);

  // Animation loop
  useEffect(() => {
    if (!isPlaying) {
      lastFrameTimeRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }
      const dt = ((now - lastFrameTimeRef.current) / 1000) * speed;
      lastFrameTimeRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_VIDEO_SECONDS) {
          setIsPlaying(false);
          return TOTAL_VIDEO_SECONDS;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  // Trigger comic audio cues on scene cuts & optic impacts when unmuted
  useEffect(() => {
    if (prevSceneIdRef.current !== activeScene.id) {
      prevSceneIdRef.current = activeScene.id;
      if (!isMuted && isPlaying) {
        comicAudio.playPageTransition();
      }
    }

    if (isMuted || !isPlaying) return;

    // Keyframe audio hits
    const triggerOnce = (key: string, fn: () => void) => {
      if (!firedCuesRef.current.has(key)) {
        firedCuesRef.current.add(key);
        fn();
      }
    };

    if (activeScene.id === 'cover-splash' && localProgress >= 0.28) {
      triggerOnce('s1-blast', () => comicAudio.playOpticBlast('heavy'));
    }
    if (activeScene.id === 'optic-physics' && localProgress >= 0.56) {
      triggerOnce('s3-blast', () => comicAudio.playOpticBlast('normal'));
    }
    if (activeScene.id === 'optic-physics' && localProgress >= 0.7) {
      triggerOnce('s3-ping', () => comicAudio.playRicochetPing());
    }
    if (activeScene.id === 'ricochet-geometry' && localProgress >= 0.24) {
      triggerOnce('s4-blast', () => comicAudio.playOpticBlast('normal'));
    }
    if (activeScene.id === 'ricochet-geometry' && localProgress >= 0.44) {
      triggerOnce('s4-ping1', () => comicAudio.playRicochetPing());
    }
    if (activeScene.id === 'ricochet-geometry' && localProgress >= 0.77) {
      triggerOnce('s4-hit', () => comicAudio.playOpticBlast('heavy'));
    }
  }, [activeScene, localProgress, isMuted, isPlaying]);

  const jumpToTime = useCallback((timeSec: number, autoPlay = true) => {
    const clamped = Math.max(0, Math.min(TOTAL_VIDEO_SECONDS, timeSec));
    firedCuesRef.current.clear();
    setCurrentTime(clamped);
    if (autoPlay) setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    if (currentTime >= TOTAL_VIDEO_SECONDS - 0.1) {
      jumpToTime(0, true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [currentTime, jumpToTime]);

  const stepChapter = useCallback(
    (dir: -1 | 1) => {
      const idx = VIDEO_SCENES.findIndex((s) => s.id === activeScene.id);
      const nextIdx = Math.max(0, Math.min(VIDEO_SCENES.length - 1, idx + dir));
      jumpToTime(VIDEO_SCENES[nextIdx].startSec, true);
    },
    [activeScene.id, jumpToTime]
  );

  const toggleFullscreen = useCallback(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard shortcuts when player is focused or general spacebar toggle
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      stepChapter(1);
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      stepChapter(-1);
    }
  };

  const activeCaption =
    localProgress < 0.5 ? activeScene.narratorBeat1 : activeScene.narratorBeat2;

  const progressPct = (currentTime / TOTAL_VIDEO_SECONDS) * 100;

  return (
    <section
      id="motion-comic"
      className="py-8 sm:py-12 border-b-[2.5px] border-[#14171F] bg-[#F7F3E9] halftone-paper"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Issue Masthead Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#14171F]/70 mb-1.5">
              <span className="font-semibold text-[#D92323]">Motion Comic Feature</span>
              <span aria-hidden="true">·</span>
              <span>Scott Summers</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">6 Scenes · 01:18</span>
            </div>
            <h1 className="font-comic-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#14171F] leading-[0.95]">
              Cyclops: Optic Force &amp; Command
            </h1>
          </div>

          <div className="text-left md:text-right">
            <span className="block font-mono text-xs uppercase tracking-wider text-[#14171F]/65">
              Active Camera Cue
            </span>
            <span className="font-semibold text-sm text-[#122340]">
              {activeScene.cameraCue}
            </span>
          </div>
        </div>

        {/* Theater Stage Wrapper */}
        <div
          ref={stageContainerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Cyclops motion comic video player"
          className={`comic-panel bg-[#14171F] flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92323] ${
            isFullscreen ? 'p-2 justify-center' : ''
          }`}
        >
          {/* 16:9 Cinema Viewport */}
          <div
            onClick={togglePlay}
            className="relative w-full aspect-video bg-[#0B1528] overflow-hidden cursor-pointer select-none"
          >
            {/* Scene Renderer */}
            {activeScene.id === 'cover-splash' && (
              <SceneCoverSplash p={localProgress} reducedMotion={prefersReducedMotion} />
            )}
            {activeScene.id === 'origin-tour' && (
              <SceneOriginTour p={localProgress} reducedMotion={prefersReducedMotion} />
            )}
            {activeScene.id === 'optic-physics' && (
              <SceneOpticPhysics p={localProgress} reducedMotion={prefersReducedMotion} />
            )}
            {activeScene.id === 'ricochet-geometry' && (
              <SceneRicochetGeometry p={localProgress} reducedMotion={prefersReducedMotion} />
            )}
            {activeScene.id === 'xmen-command' && (
              <SceneXMenCommand p={localProgress} reducedMotion={prefersReducedMotion} />
            )}
            {activeScene.id === 'legacy-montage' && (
              <SceneLegacyMontage p={localProgress} reducedMotion={prefersReducedMotion} />
            )}

            {/* Comic Transition Wipe Layer */}
            <ComicTransitionLayer
              style={activeScene.transitionIn}
              progress={transitionProgress}
              reducedMotion={prefersReducedMotion}
            />

            {/* Top-Right Scene Indicator Overlay */}
            <div className="pointer-events-none absolute top-3 right-3 z-20 bg-[#14171F]/85 border border-white/25 px-3 py-1 text-white">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#F4B41A]">
                {activeScene.chapterLabel}
              </span>
            </div>

            {/* Dynamic Comic Narrator Captions */}
            {showCaptions && (
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:left-8 sm:right-8 z-20 flex justify-center">
                <div className="comic-caption max-w-2xl px-4 py-2.5 text-center sm:text-left">
                  <p className="text-xs sm:text-sm md:text-base font-semibold text-[#14171F] leading-snug">
                    {activeCaption}
                  </p>
                </div>
              </div>
            )}

            {/* Paused / Replay Center Prompt */}
            {!isPlaying && (
              <div className="absolute inset-0 z-20 bg-[#0B1528]/40 flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label={currentTime >= TOTAL_VIDEO_SECONDS - 0.1 ? 'Replay video' : 'Play video'}
                  className="comic-btn bg-[#D92323] text-white px-6 py-3.5 font-comic-display text-2xl uppercase tracking-wide flex items-center gap-3 cursor-pointer"
                >
                  {currentTime >= TOTAL_VIDEO_SECONDS - 0.1 ? (
                    <>
                      <RotateCcw className="w-6 h-6" aria-hidden="true" />
                      Replay Motion Comic
                    </>
                  ) : (
                    <>
                      <Play className="w-6 h-6 fill-current" aria-hidden="true" />
                      Play Motion Comic
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Video Transport & Timeline Scrubber Bar */}
          <div className="bg-[#122340] text-[#F7F3E9] px-4 py-3 border-t-[2.5px] border-[#14171F] space-y-2.5">
            {/* Scrubber Bar with Chapter Tick Marks */}
            <div className="relative flex items-center">
              <input
                type="range"
                aria-label="Seek video timeline"
                min={0}
                max={TOTAL_VIDEO_SECONDS}
                step={0.1}
                value={currentTime}
                onChange={(e) => jumpToTime(parseFloat(e.target.value), isPlaying)}
                className="w-full h-2.5 bg-[#0B1528] border border-white/25 appearance-none cursor-pointer accent-[#D92323]"
                style={{
                  background: `linear-gradient(to right, #D92323 0%, #D92323 ${progressPct}%, #0B1528 ${progressPct}%, #0B1528 100%)`,
                }}
              />
            </div>

            {/* Transport Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Left: Play/Pause, Prev/Next Chapter, Timecode */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="comic-btn bg-[#D92323] text-white px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => stepChapter(-1)}
                  aria-label="Previous scene"
                  className="comic-btn bg-[#1C2D4F] text-[#F7F3E9] p-1.5 cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => stepChapter(1)}
                  aria-label="Next scene"
                  className="comic-btn bg-[#1C2D4F] text-[#F7F3E9] p-1.5 cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => jumpToTime(0, true)}
                  aria-label="Restart video"
                  className="comic-btn bg-[#1C2D4F] text-[#F7F3E9] p-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>

                <span className="font-mono text-xs text-[#F7F3E9]/90 pl-2 tabular-nums whitespace-nowrap">
                  {formatTimecode(currentTime)} / {formatTimecode(TOTAL_VIDEO_SECONDS)}
                </span>
              </div>

              {/* Right: Speed, Sound FX, Captions, Fullscreen */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center border border-[#14171F] bg-[#0B1528]">
                  {[0.75, 1, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSpeed(rate)}
                      className={`px-2 py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors cursor-pointer ${
                        speed === rate
                          ? 'bg-[#F4B41A] text-[#14171F]'
                          : 'text-[#F7F3E9]/80 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextMuted = !isMuted;
                    setIsMuted(nextMuted);
                    if (!nextMuted) {
                      comicAudio.playRicochetPing();
                    }
                  }}
                  aria-label={isMuted ? 'Enable sound effects' : 'Mute sound effects'}
                  className={`comic-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    !isMuted ? 'bg-[#F4B41A] text-[#14171F]' : 'bg-[#1C2D4F] text-[#F7F3E9]'
                  }`}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                      Sound Off
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      Sound On
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowCaptions((prev) => !prev)}
                  aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
                  className={`comic-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    showCaptions ? 'bg-[#F4B41A] text-[#14171F]' : 'bg-[#1C2D4F] text-[#F7F3E9]'
                  }`}
                >
                  <Captions className="w-4 h-4" aria-hidden="true" />
                  Captions
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="comic-btn bg-[#1C2D4F] text-[#F7F3E9] p-1.5 cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clickable Storyboard Scene Strip */}
        <div id="chapters" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {VIDEO_SCENES.map((scene: VideoSceneDef) => {
            const isCurrent = scene.id === activeScene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToTime(scene.startSec, true)}
                className={`comic-btn p-3 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#122340] text-white'
                    : 'bg-white text-[#14171F] hover:bg-[#FEF08A]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tabular-nums ${
                      isCurrent ? 'text-[#F4B41A]' : 'text-[#D92323]'
                    }`}
                  >
                    0{scene.index}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isCurrent ? 'text-white/75' : 'text-[#14171F]/60'
                    }`}
                  >
                    {formatTimecode(scene.startSec)}
                  </span>
                </div>
                <span className="block font-comic-display text-lg uppercase tracking-wide leading-tight truncate">
                  {scene.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
