# OpenSpec: Obys Agency 1:1 Re-Creation

## Purpose
Reverse-engineer and re-implement https://obys.agency as a fully working portfolio
using **Moonbit** as the core animation/physics engine, Svelte for rendering,
and Bun+Vite as the build pipeline. The re-creation must match the original's
feel, motion design, layout precision, and interactive behavior.

## Source Analysis

### Architecture (from downloaded source)
```
obys.agency/
├── index.html          SSR React app shell + seed data
├── css/d.css           14.8KB  Desktop CSS (full layout)
├── css/m.css           6.8KB   Mobile CSS
├── js/d.js             120KB   Desktop JS bundle (minified React)
├── js/m.js             59KB    Mobile JS
├── d.json                      Route data (fetched by JS)
├── font/ObysSans4.woff2        Custom font
└── favicon/                    Favicons
```

### Key Technical Systems (reverse-engineered from source)
1. **WebGL Background** (`b0` class) — WebGL2 particle/gradient shader on `<canvas id="gl">`
2. **Logo Morphing** (`ah` class) — SVG path morphing (globe → OBYS letters) with stroke-dasharray animation
3. **Preloader** (`hh` class) — Progress bar with texture loading, percentage counter, fade-out
4. **Smooth Scroll** (`I0`, `i0`, `l0` classes) — Lenis-like with wheel/keyboard input, exponential decay, parallax (`Y_`)
5. **Grid System** — 12-column with CSS custom properties (`--c`, `--g`, `--m-x`)
6. **Text Reveals** — `.ln`/`.ln_` classes: translateY(102%) → 0% staggered via JS
7. **Page Transitions** (`V0`, `D0`, `T_` classes) — SPA routing with enter/exit animations
8. **Image Lazy Load** — IntersectionObserver with fade-in, data-src swapping
9. **Easing Library** (`c0` object) — 25+ functions (sine, quad, cubic, quart, quint, expo, circ, back)

### DOM Structure (exact IDs)
```
<canvas id="gl">
<main>
  <div class="page_">
    <div class="page">
      <!-- Preloader -->
      <div id="preloader"><div id="preloader-bg"></div></div>
      <div id="prg"><div></div></div>
      <div id="preloader-prg"><span>00</span></div>
      <!-- Logo -->
      <div id="logo"><svg>...</svg></div>
      <!-- Header -->
      <header id="header">
        <div id="header-title"><svg>OBYS</svg></div>
        <div id="header-right">
          <nav id="header-menu">Work, About, Contact</nav>
          <div id="header-time"></div>
          <div id="header-contact_"><button id="header-contact">Menu</button></div>
        </div>
      </header>
      <!-- Fixed info -->
      <div id="fix"><div id="fx-co">Based in EU / email</div></div>
      <!-- Hero Work slides -->
      <div id="ho-wo">
        <div id="ho-wo-0" class="ho-wo-s_"><!-- horizontal gallery of projects --></div>
        <div id="ho-wo-1" class="ho-wo-s_"><!-- slide 2 --></div>
        <div id="ho-wo-2" class="ho-wo-s_"><!-- portfolio grid --></div>
      </div>
      <!-- About -->
      <section id="ab-co">
        <div id="ab-co-ma"><!-- large text with line reveals --></div>
        <div id="ab-me"><!-- awards + contact link --></div>
        <div id="ab-fo"><!-- footer CTA --></div>
      </section>
    </div>
  </div>
</main>
```

## Target Architecture (Moonbit-powered)

```
obys-agency-moonbit/
├── openspec/                   # You are here
│   └── spec.md
├── moonbit/                    # WASM core engine
│   ├── moon.mod.json
│   └── src/
│       ├── easing.mbt          # 25+ easing functions (port c0 object)
│       ├── math.mbt            # lerp, clamp, mapRange, normalize, smoothDamp
│       ├── timeline.mbt        # Smooth scroll engine (port I0 class)
│       ├── state.mbt           # Scene state + grid math
│       ├── text.mbt            # Text reveal stagger engine
│       ├── shader.mbt          # WebGL uniform calculations
│       └── engine.mbt          # Orchestrator - all exports
├── frontend/                   # Svelte + Vite + Bun
│   ├── index.html              # Shell with CSS variables + font
│   ├── public/
│   │   ├── font/ObysSans4.woff2
│   │   └── obys_engine.wasm
│   └── src/
│       ├── App.svelte          # Root: canvas + main wrapper
│       ├── lib/
│       │   ├── Preloader.svelte     # #preloader + #prg + #preloader-prg
│       │   ├── Logo.svelte         # #logo with SVG morphing
│       │   ├── Header.svelte       # #header with animated nav
│       │   ├── FixedInfo.svelte    # #fix with email
│       │   ├── HeroWork.svelte     # #ho-wo (all slides)
│       │   ├── AboutSection.svelte # #ab-co with line reveals
│       │   ├── WorkGrid.svelte     # Portfolio grid
│       │   ├── Footer.svelte       # #ab-fo
│       │   ├── WebGL.svelte        # WebGL2 render loop
│       │   ├── moonbit-bridge.ts   # WASM loader + fallback
│       │   └── stores.ts           # Svelte reactive stores
│       └── app.css
└── package.json
```

## Implementation Plan

### Phase 0: Source Capture ✓
- [x] Download d.css, m.css, d.js, m.js, ObysSans4.woff2
- [x] Download full index.html
- [x] Extract DOM structure, CSS variables, class names
- [x] Extract JS patterns: easing, smooth scroll, preloader, transitions

### Phase 1: Moonbit Core Engine (384 lines target)
- [x] easing.mbt — 25 easing functions using @math.cos/@math.sin/@math.pow
- [x] math.mbt — lerp, clamp, map_range, normalize_scroll, inverse_lerp
- [x] timeline.mbt — ScrollTimeline struct with RAF, set_target, smooth lerp
- [x] state.mbt — ComputedFrame, scene calculators, grid math
- [ ] text.mbt — calc_line_position, calc_reveal, stagger engine
- [ ] shader.mbt — WebGL uniform interpolators
- [x] engine.mbt — Engine struct, tick(), all accessor exports
- [x] Compile to WASM (63KB, 0 errors)

### Phase 2: Frontend Shell
- [x] index.html with embedded critical CSS + @font-face
- [ ] Copy ObysSans4.woff2 to public/font/
- [ ] Full CSS: port d.css to organized Svelte-scoped styles
- [ ] Grid system: --c, --g, --m-x CSS variables
- [ ] Responsive breakpoints (1300px, 900px, 842px)

### Phase 3: Components (DOM must match real IDs exactly)
- [ ] Preloader — #preloader-bg, #prg with Moonbit-computed translateX, #preloader-prg with %
- [ ] Logo — #logo with SVG, --logo-w/--logo-y CSS vars, spread animation
- [ ] Header — #header with difference blend, animated nav items, shrink state
- [ ] FixedInfo — #fix with email link and underline hover
- [ ] HeroWork — Multi-slide #ho-wo with sticky positioning
  - Slide 0: horizontal scrolling project links
  - Slide 1: single project showcase
  - Slide 2: portfolio grid with hover states
- [ ] AboutSection — #ab-co with large text, line reveals, awards list, CTA
- [ ] WorkGrid — CSS grid portfolio with project data
- [ ] Footer — #ab-fo with footer CTA

### Phase 4: WebGL Background
- [ ] WebGL2 context on #gl canvas
- [ ] Fragment shader for gradient/particle effect
- [ ] RequestAnimationFrame render loop
- [ ] Moonbit-computed uniform values

### Phase 5: Smooth Scroll & Parallax
- [ ] Port Lenis-like scroll from I0/i0 classes
- [ ] Wheel + keyboard input handling
- [ ] Exponential decay interpolation (moonbit timeline.raf)
- [ ] Parallax transform on page elements

### Phase 6: Integration & Polish
- [ ] Wire all Moonbit stores to Svelte components
- [ ] Test all animations match original timing/feel
- [ ] Performance: verify 60fps
- [ ] Mobile responsive
- [ ] Build pipeline: `bun run build`
- [ ] Deploy-ready output

## Design Constraints
- NO external animation libraries (no GSAP, no Lenis, no anime.js)
- ALL math/easing/computation in Moonbit WASM
- DOM must use exact same IDs and class names as original
- Custom font must be loaded and applied
- Grid must match 12-column system exactly
- Preloader must feel identical (progress bar + % counter)
- Text reveals must use .ln/.ln_ classes exactly
- mix-blend-mode: difference on fixed elements
