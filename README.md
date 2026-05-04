# Obys Agency — Moonbit Re-Creation

Concept-driven design studio portfolio recreated using **Moonbit** as the core animation engine, with **Svelte** for rendering and **Bun + Vite** for the build pipeline.

## Architecture

```
┌─────────────────────────────────────────┐
│ Moonbit (WASM)                          │
│ ├── easing.mbt    32 easing curves      │
│ ├── math.mbt      lerp/clamp/map_range  │
│ ├── timeline.mbt  Smooth scroll engine  │
│ ├── state.mbt     Scene state machine   │
│ ├── engine.mbt    Main orchestrator     │
│ └── main.mbt      WASM entry point      │
├─────────────────────────────────────────┤
│ Svelte Frontend                         │
│ ├── Preloader     Progress bar          │
│ ├── Logo          Animated OBYS logo    │
│ ├── Header        Navigation + menu     │
│ ├── HeroSection   Work showcase         │
│ ├── AboutSection  Text reveals          │
│ ├── WorkSection   Portfolio grid        │
│ └── Footer        Contact + links       │
├─────────────────────────────────────────┤
│ JS Bridge (moonbit-bridge.ts)           │
│ ├── WASM loader   (with fallback)       │
│ ├── State machine  XState-like          │
│ └── Svelte stores  Reactive state       │
└─────────────────────────────────────────┘
```

## Quick Start

```bash
# Install dependencies
cd frontend && bun install && cd ..

# Build Moonbit WASM
bun run build:moonbit

# Develop
bun run dev

# Production build
bun run build
```

## Moonbit Engine

The entire animation engine runs in Moonbit compiled to WebAssembly:

- **32 easing functions** — complete easing library (sine, quad, cubic, quart, quint, expo, circ, back, elastic)
- **Smooth scroll** — custom Lenis-like timeline with velocity tracking
- **Line reveals** — staggered text animations with per-line progress
- **State machine** — page section transitions
- **Grid math** — CSS grid calculations for responsive layout

All computed on every frame in WASM for near-native performance.

## Reverse-Engineered from

https://obys.agency — Original concept-driven design studio based in the EU.
