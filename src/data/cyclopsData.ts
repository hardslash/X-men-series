export interface EraMilestone {
  id: string;
  year: string;
  issueRef: string;
  eraTitle: string;
  rank: string;
  visorModel: string;
  summary: string;
  leadershipLesson: string;
  keyMoment: string;
}

export interface TacticalScenario {
  id: string;
  title: string;
  threatClass: string;
  objective: string;
  cyclopsAction: string;
  geometryNote: string;
  // Coordinates in a 600x340 SVG tactical grid
  cyclopsPos: { x: number; y: number };
  threatPos: { x: number; y: number; label: string };
  beamPath: Array<{ x: number; y: number }>;
  allies: Array<{
    codename: string;
    role: string;
    order: string;
    x: number;
    y: number;
    color: string;
  }>;
}

export const ARTWORK_ASSETS = {
  heroSplash: '/src/assets/images/cyclops_hero_splash_1796620224013.jpg',
  originPanel: '/src/assets/images/cyclops_origin_panel_1796620223269.jpg',
  visorBlueprint: '/src/assets/images/cyclops_visor_blueprint_1796620224056.jpg',
  xmenCommand: '/src/assets/images/cyclops_xmen_command_1796620224345.jpg',
} as const;

export const ORIGIN_PANELS = [
  {
    step: 'Panel 01',
    title: 'The Alaskan Skyfall',
    caption: 'Anchorage, Alaska · Childhood Trauma',
    text: 'Thrown from a sabotaged plane with only one parachute shared with his brother Alex, young Scott Summers survived the fall—but suffered a localized brain injury in the region governing involuntary energy control.',
    detail: 'Because that neural brake never healed, Scott cannot shut off his optic apertures naturally. Opening his eyes always releases full concussive force.',
  },
  {
    step: 'Panel 02',
    title: 'The Ruby Quartz Breakthrough',
    caption: 'Westchester, New York · Xavier’s Study',
    text: 'Recruited by Charles Xavier as the very first X-Man, Scott learned that synthetic ruby quartz shares a resonant frequency with his optic energy, safely neutralizing the force without heat or recoil.',
    detail: 'Xavier engineered both everyday ruby-quartz eyewear and a battle visor fitted with precision dual-shutter controls.',
  },
  {
    step: 'Panel 03',
    title: 'First in the Field',
    caption: 'X-Men #1 (1963) · Inaugural Field Leader',
    text: 'While teammates possessed flashier elemental or telekinetic gifts, Xavier named Scott field commander from day one—trusting his calm geometry under fire and unwavering discipline.',
    detail: 'What began as rigid obedience to Xavier’s dream gradually forged Marvel’s sharpest crisis strategist.',
  },
];

export const LEADERSHIP_PILLARS = [
  {
    index: '01',
    title: 'Innate Spatial Geometry',
    subtitle: 'Instantaneous Vector Sight',
    body: 'Scott’s mind instinctively calculates angles, surface density, and atmospheric drag in fractions of a second. Even blindfolded, he maps rooms by sound and rebounds blasts off three walls to disarm targets without harming bystanders.',
    proof: 'Capable of multi-bank ricochets across curved metallic hulls to strike targets outside direct line-of-sight.',
  },
  {
    index: '02',
    title: 'Plans 2 Through 26',
    subtitle: 'Relentless Contingency Architect',
    body: 'Scott famously rejects the phrase "Plan B" because it implies only having two plans. Before entering a mission, he drafts alphabetical contingencies tailored to every teammate’s powers, ego, and blind spots.',
    proof: 'Routinely outmaneuvers telepaths, cosmic entities, and Sentinel swarms through layered fail-safes.',
  },
  {
    index: '03',
    title: 'Absorbing the Hard Choices',
    subtitle: 'Command Under Existential Stakes',
    body: 'Leading a team that includes Omega-level mutants and fiercely independent fighters like Wolverine requires moral steel. Scott takes responsibility for impossible triage calls so the X-Men can survive as a unit.',
    proof: 'Trusted by Xavier, Storm, Magneto, and Emma Frost alike when mutantkind faces extinction.',
  },
];

export const TACTICAL_SCENARIOS: TacticalScenario[] = [
  {
    id: 'sentinel-ambush',
    title: 'Sentinel Mk. IV Ambush',
    threatClass: 'Heavy Autonomous Armor · High Threat',
    objective: 'Crack adaptive chest plating without triggering urban collateral damage.',
    cyclopsAction: 'Narrow visor aperture to 1.2 mm for a focused kinetic punch into the knee actuator, forcing the Sentinel to kneel into Wolverine’s strike zone.',
    geometryNote: 'Direct 14° upward vector followed by wide 8 mm concussive sweep to clear debris.',
    cyclopsPos: { x: 105, y: 255 },
    threatPos: { x: 465, y: 120, label: 'Sentinel Mk. IV' },
    beamPath: [
      { x: 125, y: 245 },
      { x: 445, y: 132 },
    ],
    allies: [
      {
        codename: 'Wolverine',
        role: 'Armor Finisher',
        order: 'Wait for joint lock, then sever optical relays.',
        x: 380,
        y: 235,
        color: '#EAB308',
      },
      {
        codename: 'Storm',
        role: 'Sensor Disruption',
        order: 'Blanket local radar with charged fog.',
        x: 245,
        y: 85,
        color: '#0284C7',
      },
      {
        codename: 'Colossus',
        role: 'Civilian Shield',
        order: 'Anchor perimeter barrier behind squad.',
        x: 195,
        y: 265,
        color: '#64748B',
      },
    ],
  },
  {
    id: 'hostage-extraction',
    title: 'Bank Vault Hostage Extraction',
    threatClass: 'Close Quarters · Zero Collateral Tolerance',
    objective: 'Neutralize armed guards behind reinforced cover without injuring civilians.',
    cyclopsAction: 'Execute a 2-bounce bank shot off the steel vault ceiling and brass pillar, knocking weapons from guard hands using controlled low-power concussion.',
    geometryNote: '42° ceiling deflection → 38° pillar ricochet → precise wrist-level shockwave.',
    cyclopsPos: { x: 95, y: 250 },
    threatPos: { x: 490, y: 235, label: 'Armed Squad Behind Cover' },
    beamPath: [
      { x: 115, y: 240 },
      { x: 270, y: 65 },
      { x: 425, y: 145 },
      { x: 482, y: 222 },
    ],
    allies: [
      {
        codename: 'Nightcrawler',
        role: 'Immediate Extraction',
        order: 'Teleport hostages out on the exact millisecond of impact.',
        x: 365,
        y: 255,
        color: '#4F46E5',
      },
      {
        codename: 'Jean Grey',
        role: 'Telekinetic Containment',
        order: 'Form silent kinetic domes over civilian zone.',
        x: 215,
        y: 195,
        color: '#16A34A',
      },
    ],
  },
  {
    id: 'juggernaut-break',
    title: 'Juggernaut Momentum Break',
    threatClass: 'Unstoppable Kinetic Mass · Perimeter Defense',
    objective: 'Redirect Cain Marko’s forward charge away from Xavier’s School foundation.',
    cyclopsAction: 'Do not try to stop him head-on. Fire wide-angle concussive blasts at the ground ahead of his stride to fracture footing while Jean lifts the earth beneath.',
    geometryNote: 'Low-angle -18° ground trenching shot converts linear momentum into vertical stumble.',
    cyclopsPos: { x: 110, y: 170 },
    threatPos: { x: 470, y: 175, label: 'Juggernaut Charge' },
    beamPath: [
      { x: 130, y: 168 },
      { x: 350, y: 225 },
      { x: 455, y: 190 },
    ],
    allies: [
      {
        codename: 'Jean Grey',
        role: 'Terrain Shift',
        order: 'Elevate fractured slab 4 meters as he crosses trench.',
        x: 250,
        y: 95,
        color: '#16A34A',
      },
      {
        codename: 'Colossus',
        role: 'Flank Redirect',
        order: 'Strike shoulder perpendicular to charge axis.',
        x: 365,
        y: 110,
        color: '#64748B',
      },
      {
        codename: 'Storm',
        role: 'Crosswind Shear',
        order: 'Focus 90-knot updraft beneath lifted debris.',
        x: 185,
        y: 270,
        color: '#0284C7',
      },
    ],
  },
  {
    id: 'orbital-bastion',
    title: 'Magneto Orbital Shield Breach',
    threatClass: 'Magnetic Fortress · Combined Arms',
    objective: 'Overload localized magnetic harmonics long enough for the strike team to enter.',
    cyclopsAction: 'Unleash maximum-aperture sustained optic barrage on a single harmonic node, forcing Magneto to divert shield power while Nightcrawler bypasses the gap.',
    geometryNote: 'Full 12 mm aperture continuous beam · 0° direct saturation vector.',
    cyclopsPos: { x: 100, y: 175 },
    threatPos: { x: 475, y: 175, label: 'Magnetic Shield Core' },
    beamPath: [
      { x: 122, y: 175 },
      { x: 452, y: 175 },
    ],
    allies: [
      {
        codename: 'Storm',
        role: 'Electromagnetic Overload',
        order: 'Chain lightning into the exact node Scott saturates.',
        x: 235,
        y: 80,
        color: '#0284C7',
      },
      {
        codename: 'Nightcrawler',
        role: 'Breach Insertion',
        order: 'Port inside shield perimeter during 0.4s harmonic dip.',
        x: 345,
        y: 260,
        color: '#4F46E5',
      },
      {
        codename: 'Wolverine',
        role: 'Close Quarters Pressure',
        order: 'Ride extraction line—stay clear of primary magnetic arc.',
        x: 225,
        y: 255,
        color: '#EAB308',
      },
    ],
  },
];

export const ERA_MILESTONES: EraMilestone[] = [
  {
    id: '1963',
    year: '1963',
    issueRef: 'X-Men #1',
    eraTitle: 'Silver Age Rookie',
    rank: 'Inaugural Field Leader',
    visorModel: 'Mk. I Brass & Ruby Frame',
    summary: 'At just 16–18 years old, Scott carried Xavier’s tactical mandate in the original navy-and-gold uniform, terrified of losing control of his eyes while keeping Beast, Iceman, Angel, and Marvel Girl alive.',
    leadershipLesson: 'Discipline as survival: strict rehearsal in the Danger Room forged lifelong muscle memory.',
    keyMoment: 'Outsmarted Magneto at Cape Citadel on the X-Men’s very first deployment.',
  },
  {
    id: '1975',
    year: '1975–1980',
    issueRef: 'Giant-Size X-Men #1',
    eraTitle: 'Commander of the New Guard',
    rank: 'Squad Captain',
    visorModel: 'Mk. II Hooded Cowl Visor',
    summary: 'When the original team was captured on Krakoa, Scott stayed behind to train an international roster of volatile strangers—Wolverine, Storm, Nightcrawler, and Colossus—turning loners into a family.',
    leadershipLesson: 'Earned authority: winning respect from fiercely independent veterans through competence, not volume.',
    keyMoment: 'Coordinated the defeat of Proteus and stood beside Jean Grey through the Dark Phoenix Saga.',
  },
  {
    id: '1991',
    year: '1991',
    issueRef: 'X-Men Vol. 2 #1',
    eraTitle: 'Blue Team Tactician',
    rank: 'Strike Team Commander',
    visorModel: 'Mk. IV Pouch-Harness Visor',
    summary: 'In Jim Lee’s iconic blue-and-gold harness, Scott led the X-Men’s primary strike unit (Wolverine, Gambit, Rogue, Beast, Psylocke, Jubilee) against Asteroid M, Omega Red, and Magneto’s Acolytes.',
    leadershipLesson: 'Parallel command: dividing mutant forces into Blue and Gold units to cover global threats simultaneously.',
    keyMoment: 'Defeated Mr. Sinister’s schemes and mastered multi-team Danger Room choreography.',
  },
  {
    id: '2008',
    year: '2008–2012',
    issueRef: 'Messiah Complex / Utopia',
    eraTitle: 'General of Mutant Survival',
    rank: 'Head of State & Defense',
    visorModel: 'Mk. VI Sleek Tactical Visor',
    summary: 'With fewer than 200 mutants left on Earth, Scott stepped beyond Xavier’s shadow, establishing the island sanctuary of Utopia and deploying every mutant as a coordinated defensive shield.',
    leadershipLesson: 'Strategic deterrence: convincing even Magneto and Namor to kneel and serve under one unified banner.',
    keyMoment: 'Held off Norman Osborn’s Dark Avengers and Nimrod Sentinels with surgical contingency warfare.',
  },
  {
    id: '2019',
    year: '2019–Present',
    issueRef: 'House of X / X-Men',
    eraTitle: 'Captain Commander of Krakoa',
    rank: 'Captain Commander',
    visorModel: 'Mk. VIII Precision Quartz Visor',
    summary: 'Named Captain Commander of the mutant nation Krakoa, Scott reclaimed his hopeful idealism—leading flagship X-Men rescue squads from New York’s Treehouse while defending Earth and mutantkind alike.',
    leadershipLesson: 'Balance restored: uniting wartime tactical brilliance with the heroic optimism that started it all.',
    keyMoment: 'Led the assault on Orchis’s Mother Mold station in deep space to protect mutantkind’s future.',
  },
];
