# Obys Agency — Moonbit Re-Creation

A 1:1 reverse-engineering of [obys.agency](https://obys.agency) — a concept-driven design studio portfolio — re-implemented using **Moonbit** (compiled to WebAssembly) as the core animation and physics engine, **Svelte 5** for reactive DOM rendering, and **Bun + Vite** for the build pipeline.

## Overview

| Layer | Technology | Purpose |
|---|---|---|
| **Animation Engine** | Moonbit → WASM | Easing, scroll timeline, text reveals, grid math — all computed on every frame |
| **Rendering** | Svelte 5 | Reactive UI components bound to WASM-computed state via Svelte stores |
| **WebGL** | WebGL2 | Background particle/gradient shader on `<canvas id="gl">` |
| **Build** | Bun + Vite | TypeScript compilation, WASM bundling, dev server with HMR |
| **Reference Source** | Downloaded from obys.agency | CSS, JS, font, images used for analysis (stored in `_source/`) |

## Architecture

```
┌── Moonbit (moonbit/) ──────────────────────────────────────┐
│  src/                                                       │
│  ├── easing.mbt     32 easing curves (sine, quad, cubic...) │
│  ├── math.mbt       lerp, clamp, map_range, inverse_lerp    │
│  ├── timeline.mbt   RAF-based smooth scroll engine          │
│  ├── state.mbt      Scene state machine + grid math         │
│  ├── engine.mbt     Main orchestrator — exports all values  │
│  └── main.mbt       WASM entry point                        │
│  Compiles to ~63KB frontend/public/obys_engine.wasm         │
├─────────────────────────────────────────────────────────────┤
│  JS Bridge (frontend/src/lib/moonbit-bridge.ts)             │
│  ├── WASM loader with CPU fallback                          │
│  ├── State-machine pattern (XState-inspired)                │
│  └── Svelte reactive stores                                 │
├─────────────────────────────────────────────────────────────┤
│  Svelte Frontend (frontend/src/lib/)                        │
│  ├── Preloader.svelte    Loading progress bar               │
│  ├── Logo.svelte         Animated OBYS logo (SVG morphing)  │
│  ├── Header.svelte       Navigation + menu toggle           │
│  ├── FixedInfo.svelte    Sticky email/location bar          │
│  ├── HeroWork.svelte     Multi-slide work showcase          │
│  ├── WorkGrid.svelte     CSS grid portfolio                 │
│  ├── AboutSection.svelte Text reveal animations             │
│  ├── Footer.svelte       Contact call-to-action             │
│  └── WebGLCanvas.svelte  WebGL2 render loop                 │
└─────────────────────────────────────────────────────────────┘
```

## Quick Start

**Prerequisites:** [Moonbit compiler](https://moonbitlang.com), [Bun](https://bun.sh)

```bash
# Install frontend dependencies
cd frontend && bun install && cd ..

# Build Moonbit to WASM
bun run build:moonbit

# Start dev server
bun run dev

# Production build
bun run build

# Preview production build
bun run preview
```

## Commands

| Command | Description |
|---|---|
| `bun run dev` | Start Vite dev server (HMR) |
| `bun run build:moonbit` | Compile Moonbit → WASM, copy to frontend/public/ |
| `bun run build:frontend` | Build Svelte app for production |
| `bun run build` | Full build: Moonbit + Svelte |
| `bun run preview` | Preview production build locally |
| `bun run check` | Type-check Moonbit source |
| `bun run clean` | Remove all build artifacts |

## Moonbit Engine Features

- **32 easing functions** — Linear, Sine, Quad, Cubic, Quart, Quint, Expo, Circ, Back, Elastic, Bounce (in/out/inOut variants)
- **Smooth scroll** — Lenis-like timeline with velocity tracking and exponential decay
- **Text reveals** — Staggered line animations with per-line progress calculation
- **Scene state machine** — Preloader → Logo → Hero → About transitions with computed properties
- **Grid math** — CSS grid column/row calculations for responsive layout
- **WebGL uniforms** — Shader uniform interpolation driven by scroll/timeline state

All math runs in WebAssembly every animation frame for near-native performance.

## DOM Structure (Matches Original)

The Svelte components render the exact same DOM IDs and class names as the original obys.agency site:

```
<canvas id="gl">
<main>
  <div class="page_">
    <div class="page">
      <div id="preloader"><div id="preloader-bg"></div></div>
      <div id="prg"><div></div></div>
      <div id="preloader-prg"><span>00</span></div>
      <div id="logo"><svg>...</svg></div>
      <header id="header">...</header>
      <div id="fix">...</div>
      <div id="ho-wo"><!-- 3 slides --></div>
      <section id="ab-co">...</section>
      <footer id="ab-fo">...</footer>
    </div>
  </div>
</main>
```

## Project Structure

```
obys-agency-moonbit/
├── openspec/              Detailed engineering spec + implementation plan
├── moonbit/               WASM core engine (Moonbit)
│   ├── moon.mod.json
│   └── src/
│       ├── easing.mbt
│       ├── engineering.mbt
│       ├── main.mbt
│       ├── math.mbt
│       ├── state.mbt
│       └── timeline.mbt
├── frontend/              Svelte application (Bun + Vite)
│   ├── src/
│   │   ├── App.svelte
│   │   ├── app.css
│   │   ├── main.ts
│   │   └── lib/           All UI components
│   ├── public/
│   │   ├── font/           Custom ObysSans4.woff2
│   │   ├── obys.css        CSS variable system + grid
│   │   └── obys_engine.wasm (generated)
│   ├── package.json
│   ├── vite.config.ts
│   └── svelte.config.js
├── _source/               Reference: original obys.agency source
├── www/                   Additional reference assets
├── package.json           Root scripts (orchestrates builds)
└── reset.css              Base CSS reset
```

## Design Principles

- **Zero external animation libraries** — No GSAP, Lenis, anime.js, or framer-motion
- **WASM-first computation** — All math/easing/interpolation runs in Moonbit
- **Exact DOM fidelity** — IDs and class names mirror the original for 1:1 behavior
- **Custom font** — ObysSans4.woff2 loaded via @font-face
- **12-column CSS grid** — `--c`, `--g`, `--m-x` custom properties
- **Responsive** — Breakpoints at 1300px, 900px, 842px
