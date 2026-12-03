export const weatheringMeta = {
  name: "Weathering",
  tagline: "Time made audible: a generative ambient sound studio",
  category: "Generative ambient multi-effect",
  headline: "Textures that arrive on their own terms.",
  pitch:
    "You set the odds and the clock; Weathering lets grain, drive, echo, and pitch-shimmer appear on their own terms, ring out naturally after the gate closes, and print to varispeed tape and space.",
  onboardingLine:
    "You’re not switching four pedals on—you’re setting when each voice may speak. Delay and crystal are sends that outlive the gate.",
  price: "$25.00",
  version: "1.0.0",
} as const;

export const valueProps = [
  {
    title: "Tail-preserving sends",
    body: "Delay and crystalizer use input send VCAs rather than hard output mutes—echoes and octave shimmer keep singing naturally after the gate closes.",
  },
  {
    title: "Four-way probability",
    body: "Cycle LFO, Peak Throw, and Audio Gate triggers roll independent or synced-chain odds for grain, saturation, delay, and crystalizer.",
  },
  {
    title: "Tape ↔ Space order swap",
    body: "Flip the output stage in one click: age your wet chain on tape before the hall, or warp the entire reverb tail on the reel.",
  },
  {
    title: "Disintegrate & Freeze",
    body: "Session-scale tape erosion (10–300 s) pairs with Grain Freeze and Space Freeze for evolving ambient beds and live performance.",
  },
] as const;

export const triggerModes = [
  {
    name: "Cycle LFO",
    feel: "Tides",
    description:
      "Stereo LFO (0.01–20 Hz or tempo-synced) opens voices on a rhythmic or ultra-slow clock.",
  },
  {
    name: "Peak Throw",
    feel: "Blooms",
    description:
      "AHR envelope throws saturation, delay, and crystal shimmer into the reverb tail on LFO peaks.",
  },
  {
    name: "Audio Gate",
    feel: "Playing-driven",
    description:
      "Ties texture to your input dynamics—textures bloom only when your playing crosses the gate.",
  },
] as const;

export const signalChain = [
  {
    stage: "01 · When",
    name: "Modulation Tower",
    detail: "LFO + trigger mode + per-lane or synced-chain probability",
  },
  {
    stage: "02 · What",
    name: "Grain → Sat → Delay → Crystal",
    detail: "Four voices in series; delay & crystal are send-gated so tails outlive the gate",
  },
  {
    stage: "03 · Where it lands",
    name: "Tape ↔ Space",
    detail: "Swappable varispeed tape & algorithmic Space, into latency-aligned Master mix",
  },
] as const;

export type FeatureModule = {
  name: string;
  role: string;
  accentVar: string;
  description: string;
  highlights: string;
};

export const featureModules: FeatureModule[] = [
  {
    name: "Modulation Tower",
    role: "LFO + Probability",
    accentVar: "--color-headline",
    description:
      "The brain of Weathering: an LFO and probability engine that decides when grain, drive, delay, and shimmer speak—by cycle, by LFO peak, or when your playing crosses the gate.",
    highlights: "0.01–20 Hz stereo LFO · tempo sync · live scope",
  },
  {
    name: "Granular Cloud",
    role: "Cloud Voice",
    accentVar: "--accent-grain",
    description:
      "Stereo granular cloud—forward mist, harmonic haze, or reverse drift—that thickens the wet chain without replacing your source.",
    highlights: "12 grains · ~6 s buffer · Lush, Shimmer Haze, Reverse Drift · Freeze",
  },
  {
    name: "Saturation",
    role: "Color Voice",
    accentVar: "--accent-saturation",
    description:
      "Oversampled saturation—tube, tape, or diode—with tone tilt and phase-safe blend.",
    highlights: "4× oversampling · 3 curves · depth rides drive when open",
  },
  {
    name: "Delay",
    role: "Echo Send",
    accentVar: "--accent-delay",
    description:
      "Ambient stereo delay—send-gated so echoes keep dying away after the trigger ends.",
    highlights: "Up to 4 s · stereo / ping-pong · wow & flutter · filtered feedback",
  },
  {
    name: "Crystalizer",
    role: "Pitch Send",
    accentVar: "--accent-crystal",
    description:
      "Pitch-shifted grains for octave shimmer or sub weight—tails that keep singing after the gate.",
    highlights: "+12, +19, +7, −12 intervals · reverse option · shimmer feedback",
  },
  {
    name: "Tape",
    role: "Output Stage",
    accentVar: "--accent-tape",
    description:
      "Varispeed tape with four machine souls and disintegrate—wear that deepens across a performance.",
    highlights: "0.5×–2.0× varispeed · dictaphone to reel · Disintegrate 10–300 s",
  },
  {
    name: "Space",
    role: "Output Stage",
    accentVar: "--accent-reverb",
    description:
      "Large algorithmic space—cosmic, harmonic, or dark—with freeze for infinite beds.",
    highlights: "Blackhole, Shimmer, Dark Hall · 8×8 FDN · Freeze tank",
  },
  {
    name: "Master",
    role: "Bus & Mix",
    accentVar: "--color-accent-explore",
    description:
      "Latency-aligned dry/wet, tape/space order swap, and safety ceiling for long tails.",
    highlights: "Equal-power dry/wet · phase-coherent · audio-thread safe",
  },
];

export const factoryPresets = [
  {
    name: "Clear Horizon",
    angle: "Template for odds",
    description: "Clean starting point for Cycle LFO probability and tail-preserving sends.",
  },
  {
    name: "Tape Disintegration",
    angle: "Session-long wear",
    description: "Slowly eroding tape character across a performance or standalone session.",
  },
  {
    name: "Shimmering Ice",
    angle: "Harmonic stack",
    description: "Crystal pitch grains feeding Space Shimmer for glacial upper harmonics.",
  },
  {
    name: "Blackhole Reel",
    angle: "Cosmic density",
    description: "Ultra-slow LFO swells into long Blackhole decay and warm varispeed tape.",
  },
  {
    name: "Submerged Cathedral",
    angle: "Space → Tape order",
    description: "Vast dark hall printed onto aging tape so the entire room warps on the reel.",
  },
  {
    name: "Broken Dictaphone",
    angle: "Grit + rhythmic motion",
    description: "Audio gate driving tight grains, short delay, and lo-fi dictaphone saturation.",
  },
] as const;

export const formats = [
  {
    id: "vst3",
    label: "VST3",
    detail: "Ableton Live, Bitwig, Reaper, Cubase, Studio One, FL Studio, and more.",
  },
  {
    id: "clap",
    label: "CLAP",
    detail: "Bitwig Studio, Reaper, and other modern CLAP hosts.",
  },
  {
    id: "au",
    label: "Audio Unit",
    detail: "Logic Pro, GarageBand, and MainStage on macOS.",
  },
  {
    id: "standalone",
    label: "Standalone",
    detail: "Desktop app without a host—Disintegrate advances from input activity.",
  },
] as const;

export const systemRequirements = {
  summary:
    "macOS 11.0 or newer (universal binary). Windows and Linux builds follow the plugin release matrix.",
  bullets: [
    "Apple Silicon or Intel Mac",
    "DAW with VST3, CLAP, or AU support (standalone app included)",
    "Stereo audio interface recommended",
  ],
} as const;