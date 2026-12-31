export interface Project {
  id: string;
  index: string;
  name: string;
  kicker: string;
  status: string;
  tagline: string;
  summary: string;
  stack: string[];
  art: 'sonora' | 'storos';
  theme: 'violet' | 'paper';
  href: string | null;
  links?: { label: string; href: string; external?: boolean }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'sonora',
    index: '01',
    name: 'SONORA',
    kicker: 'Native desktop music player',
    status: 'In development · early prototype',
    tagline: 'A local-first player that treats your music library like it matters.',
    summary:
      'A native desktop music player for local files, built around C++20, Qt 6 and GStreamer. The foundation is in place; reliable playback and the rest of the player are still being built.',
    stack: ['C++20', 'Qt 6', 'Qt Quick / QML', 'CMake', 'Ninja', 'GStreamer', 'playbin3'],
    art: 'sonora',
    theme: 'violet',
    href: '/work/sonora/',
  },
  {
    id: 'storos',
    index: '02',
    name: 'StorOS',
    kicker: 'Small-business store manager',
    status: 'Built · Flutter desktop app',
    tagline: 'Inventory, sales and payments for a real shop — not a demo.',
    summary:
      'A practical desktop app for small businesses: customers, products, new sales, payment records and sales history, backed by a persistent local SQLite database. It also appeared on the Microsoft Store.',
    stack: ['Flutter', 'Dart', 'SQLite', 'sqflite_common_ffi'],
    art: 'storos',
    theme: 'paper',
    href: '/work/storos/',
  },
];

export interface StackGroup {
  id: string;
  label: string;
  index: string;
  headline: string;
  body: string;
  items: { name: string; note: string }[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'native',
    label: 'Native & desktop',
    index: '01',
    headline: 'Close to the metal, when it counts.',
    body: 'Desktop software with a real interface, real audio and real build systems. Currently learning Qt 6 in depth by building SONORA.',
    items: [
      { name: 'C++20', note: 'Primary language for SONORA' },
      { name: 'Qt 6', note: 'Widgets, models and desktop integration' },
      { name: 'Qt Quick / QML', note: 'Declarative interface layer' },
      { name: 'CMake', note: 'Build configuration' },
      { name: 'Ninja', note: 'Fast incremental builds' },
      { name: 'GStreamer', note: 'playbin3 playback pipelines' },
    ],
  },
  {
    id: 'apps',
    label: 'Apps & data',
    index: '02',
    headline: 'Useful software that solves a real day.',
    body: 'Flutter and Dart for practical, database-backed desktop apps. SQLite when the data needs to stay on the machine and stay put.',
    items: [
      { name: 'Flutter', note: 'Cross-platform UI toolkit' },
      { name: 'Dart', note: 'Application language' },
      { name: 'SQLite', note: 'Local, persistent storage' },
      { name: 'sqflite_common_ffi', note: 'SQLite bindings for desktop' },
    ],
  },
  {
    id: 'systems',
    label: 'Systems & craft',
    index: '03',
    headline: 'The environment is part of the work.',
    body: 'Arch Linux on Wayland with Hyprland, tuned by hand. If the tooling is not pleasant, the work is not pleasant.',
    items: [
      { name: 'Arch Linux', note: 'Daily driver' },
      { name: 'Hyprland', note: 'Wayland compositor, custom config' },
      { name: 'Wayland', note: 'Display protocol' },
      { name: 'SDDM', note: 'Display manager' },
      { name: 'Zsh', note: 'Shell, tuned' },
      { name: 'Neovim', note: 'Editor' },
      { name: 'Kitty', note: 'Terminal' },
      { name: 'Starship', note: 'Shell prompt' },
      { name: 'Yazi', note: 'File manager' },
      { name: 'Fuzzel', note: 'Application launcher' },
      { name: 'Waybar', note: 'Status bar' },
      { name: 'Quickshell', note: 'Desktop widgets' },
      { name: 'Awww', note: 'Wallpaper daemon' },
      { name: 'Catppuccin', note: 'Inspired dark palette' },
    ],
  },
  {
    id: 'making',
    label: 'Making & web',
    index: '04',
    headline: 'Whatever the idea needs to exist.',
    body: 'This site is hand-built with Astro, TypeScript and plain CSS. Earlier detours into Kotlin and Compose Multiplatform still shape how I think about UI.',
    items: [
      { name: 'Astro', note: 'This site' },
      { name: 'TypeScript', note: 'Site behaviour and this interactive layer' },
      { name: 'CSS', note: 'Hand-written, no framework' },
      { name: 'HTML', note: 'Semantic foundation' },
      { name: 'Kotlin', note: 'Earlier app experiments' },
      { name: 'Jetpack Compose', note: 'Earlier UI experiments' },
      { name: 'Compose Multiplatform', note: 'Spotube UI exploration' },
    ],
  },
];

export const ENVIRONMENT = {
  os: 'Arch Linux',
  wm: 'Hyprland (Wayland)',
  palette: 'Catppuccin-inspired dark',
  cpu: 'AMD Ryzen 5 5600GT',
  gpu: 'NVIDIA GeForce RTX 4060',
  ram: '16 GB DDR4',
  display: '1920 × 1080 · 144 Hz',
  network: '~500 Mbps Ethernet',
} as const;

export interface Experiment {
  index: string;
  name: string;
  kind: string;
  status: string;
  description: string;
  tags: string[];
  art: 'spotube' | 'genesis' | 'linux';
}

export const EXPERIMENTS: Experiment[] = [
  {
    index: 'A',
    name: 'Spotube — UI exploration',
    kind: 'Codebase study',
    status: 'Exploration',
    description:
      'Working through the Spotube codebase with Kotlin and Compose Multiplatform, experimenting with UI polish and translucency. A study, not a finished product or a claim of ownership.',
    tags: ['Kotlin', 'Compose Multiplatform', 'UI'],
    art: 'spotube',
  },
  {
    index: 'B',
    name: 'GENESIS',
    kind: 'Learning concept',
    status: 'Concept',
    description:
      'An educational neural-network concept: variables and functions, vectors and matrices, weights and biases, activation, forward propagation, loss, derivatives, backpropagation and gradient descent — aiming for something visual and interactive.',
    tags: ['Neural networks', 'Math', 'Visualisation'],
    art: 'genesis',
  },
  {
    index: 'C',
    name: 'Linux, tuned by hand',
    kind: 'Environment',
    status: 'Ongoing',
    description:
      'A Hyprland desktop built from custom configuration and keybindings, with a Catppuccin-inspired palette and translucent surfaces. The setup is part of the craft, not a side note.',
    tags: ['Arch Linux', 'Hyprland', 'Dotfiles'],
    art: 'linux',
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Build the useful thing first',
    body: 'No pitch decks, no mockups pretending to be products. If a shop needs to record a sale or a player needs to play a FLAC file, that is the part that gets built first.',
  },
  {
    index: '02',
    title: 'Stay curious on purpose',
    body: 'Apps, audio, neural nets, desktop rice — different problems keep the thinking sharp. “Jack of all trades” is the job description, not an apology.',
  },
  {
    index: '03',
    title: 'Keep it local and honest',
    body: 'Software should work on your machine, keep your data with you, and say plainly what it can and cannot do yet. That is the standard this site is held to as well.',
  },
];

export const WORKBENCH_PROCESS = [
  { step: '01', title: 'Notice', body: 'A real friction — a missing tool, a rough edge, a question worth chasing.' },
  { step: '02', title: 'Build small', body: 'A thin, working slice. Real files, real data, real playback before features multiply.' },
  { step: '03', title: 'Use it', body: 'The app gets used in a shop, on a desk, on a laptop. Rough edges show up fast.' },
  { step: '04', title: 'Refine', body: 'Polish what works, rebuild what does not, and write down what is still missing.' },
];
