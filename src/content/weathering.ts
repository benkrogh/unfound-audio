export const weatheringMeta = {
  name: "Weathering",
  tagline: "Generative ambient multi-effect",
  pitch:
    "A stereo generative ambient multi-effect. Probability-driven modulation chooses when four processors speak; varispeed tape and a large algorithmic reverb finish the bus—with a phase-coherent dry path.",
  version: "1.0.0",
} as const;

export const valueProps = [
  {
    title: "Probability routing",
    body: "Cycle LFO, peak throw, and audio-gate triggers roll grain, saturation, delay, and crystalizer—with independent or synced-chain modes.",
  },
  {
    title: "Tape → Space",
    body: "Reorder varispeed tape and a modulated feedback-network reverb. Disintegrate wear, shimmer, and infinite freeze for long tails.",
  },
  {
    title: "Host-ready",
    body: "VST3, CLAP, Audio Unit on macOS, plus a standalone app. Stereo in/out with latency-aligned dry/wet mixing.",
  },
  {
    title: "Built for real time",
    body: "Audio-thread-safe DSP with no allocations in processBlock—designed for long ambient sessions.",
  },
] as const;

export type FeatureModule = {
  name: string;
  accentVar: string;
  description: string;
};

export const featureModules: FeatureModule[] = [
  {
    name: "Granular",
    accentVar: "--accent-grain",
    description:
      "Twelve Hann-windowed grains across lush, shimmer, and reverse modes—with freeze and stereo spray.",
  },
  {
    name: "Saturation",
    accentVar: "--accent-saturation",
    description:
      "4× oversampled triode, tape, or diode curves with pre-emphasis and tilt tone control.",
  },
  {
    name: "Delay",
    accentVar: "--accent-delay",
    description:
      "Up to four seconds, tempo sync, ping-pong, wow/flutter, and send-controlled input VCA.",
  },
  {
    name: "Crystalizer",
    accentVar: "--accent-crystal",
    description:
      "Pitched grain clusters with shimmer feedback for sparkling, frozen atmospheres.",
  },
  {
    name: "Tape",
    accentVar: "--accent-tape",
    description:
      "Varispeed transport, quality presets, oxide wear, and transport-linked Disintegrate.",
  },
  {
    name: "Space",
    accentVar: "--accent-reverb",
    description:
      "Blackhole, Shimmer, and Dark Hall modes on an 8×8 modulated feedback network.",
  },
];

export const formats = [
  {
    id: "vst3",
    label: "VST3",
    detail: "Ableton, Bitwig, Reaper, Cubase, Studio One, FL Studio, and more.",
  },
  {
    id: "clap",
    label: "CLAP",
    detail: "Bitwig, Reaper, and other CLAP hosts.",
  },
  {
    id: "au",
    label: "Audio Unit",
    detail: "Logic Pro, GarageBand, MainStage (macOS).",
  },
  {
    id: "standalone",
    label: "Standalone",
    detail: "Desktop app without a host—Disintegrate advances from input activity.",
  },
] as const;

export const systemRequirements = {
  summary: "macOS 11.0 or newer (universal binary). Windows and Linux builds follow the plugin release matrix.",
  bullets: [
    "Apple Silicon or Intel Mac",
    "DAW with VST3, CLAP, or AU support (standalone included)",
    "Stereo audio interface recommended",
  ],
} as const;