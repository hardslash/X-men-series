export type TransitionStyle = 'beam-wipe' | 'ink-slash' | 'starburst-iris' | 'gutter-slide';

export interface VideoSceneDef {
  id: string;
  index: number;
  chapterLabel: string;
  title: string;
  cameraCue: string;
  transitionIn: TransitionStyle;
  startSec: number;
  endSec: number;
  narratorBeat1: string;
  narratorBeat2: string;
}

export const TOTAL_VIDEO_SECONDS = 78;

export const VIDEO_SCENES: VideoSceneDef[] = [
  {
    id: 'cover-splash',
    index: 1,
    chapterLabel: 'Scene 01 · Cold Open',
    title: 'The Crimson Strategist',
    cameraCue: 'Slow Ken Burns Push-In + Optic Impact Shake',
    transitionIn: 'beam-wipe',
    startSec: 0,
    endSec: 11,
    narratorBeat1: 'Meet Scott Summers—the very first X-Man recruited by Charles Xavier.',
    narratorBeat2: 'Behind a narrow slit of ruby quartz lies unstoppable kinetic force—and Marvel’s sharpest tactical mind.',
  },
  {
    id: 'origin-tour',
    index: 2,
    chapterLabel: 'Scene 02 · Origin Panels',
    title: 'Why He Never Blinks Free',
    cameraCue: '3-Panel Comic Page Whip-Pan & Zoom',
    transitionIn: 'ink-slash',
    startSec: 11,
    endSec: 25,
    narratorBeat1: 'A childhood plane crash in Alaska left Scott with a localized neural injury—removing his brain’s natural off-switch.',
    narratorBeat2: 'Xavier discovered synthetic ruby quartz cancels the blast safely, restoring Scott’s sight and forging a hero.',
  },
  {
    id: 'optic-physics',
    index: 3,
    chapterLabel: 'Scene 03 · Optic Physics',
    title: 'Not a Heat Laser',
    cameraCue: 'Blueprint Scan Pan + Split-Frame Beam Strike',
    transitionIn: 'gutter-slide',
    startSec: 25,
    endSec: 39,
    narratorBeat1: 'Cyclops’s eyes are living portals to pure concussive force—delivering zero heat and massive momentum.',
    narratorBeat2: 'Because his beam carries pure kinetic energy, dense metals reflect it cleanly instead of melting.',
  },
  {
    id: 'ricochet-geometry',
    index: 4,
    chapterLabel: 'Scene 04 · Geometry',
    title: 'The 2-Bounce Trick Shot',
    cameraCue: 'Tracking Camera Following 2-Bounce Vector',
    transitionIn: 'starburst-iris',
    startSec: 39,
    endSec: 53,
    narratorBeat1: 'Scott’s mind calculates reflection angles, surface density, and wind drag in split seconds.',
    narratorBeat2: 'Tightening his visor shutter to 1.2 mm lets him bank shots off two walls to strike behind enemy shields.',
  },
  {
    id: 'xmen-command',
    index: 5,
    chapterLabel: 'Scene 05 · Command',
    title: 'Why Gods Follow Scott',
    cameraCue: 'Widescreen Squad Pan + Tactical Vector Overlay',
    transitionIn: 'beam-wipe',
    startSec: 53,
    endSec: 67,
    narratorBeat1: 'He stands beside telepaths, storm-goddesses, and fierce loners—yet when alarms sound, they wait for his call.',
    narratorBeat2: 'With 26+ contingency plans in his head, Cyclops turns solo powers into an interlocking strike team.',
  },
  {
    id: 'legacy-montage',
    index: 6,
    chapterLabel: 'Scene 06 · Legacy',
    title: 'From Rookie to Commander',
    cameraCue: 'Rapid-Cut Era Montage + Final Pull-Back',
    transitionIn: 'ink-slash',
    startSec: 67,
    endSec: 78,
    narratorBeat1: 'From Silver Age teen leader in 1963 to Blue Team strike captain, Utopia general, and Krakoan Captain Commander.',
    narratorBeat2: 'Cyclops leads not because he is the strongest mutant—but because he refuses to let the X-Men fail.',
  },
];
