import { writable, derived } from 'svelte/store';
import type { MoonbitEngine, MoonbitComputedFrame } from './moonbit-bridge';
import { getEngine } from './moonbit-bridge';
import { transition, initialState, type SiteContext, type SiteEvent } from './state-machine';

// Reactive window dimensions
export const viewport = writable({ width: 1440, height: 900 });

// Raw scroll position
export const rawScroll = writable(0);

// Moonbit computed frame - updated every RAF
export const computedFrame = writable<MoonbitComputedFrame>({
  preloaderPct: 0,
  preloaderX: -101,
  scrollY: 0,
  smoothY: 0,
  logoW: 13,
  logoY: 0,
  headerSlide: 110,
  heroProgress: 0,
  aboutLines: [102, 102, 102, 102, 102],
  gridC: 90,
  gridG: 28,
  fps: 60,
  isPreloaderComplete: false,
});

// Site state machine context
export const siteContext = writable<SiteContext>(initialState);

// Send event to state machine
export function send(event: SiteEvent) {
  siteContext.update(ctx => transition(ctx, event));
}

// Animation loop - tick Moonbit engine every frame
let rafId: number | null = null;
let lastTime = 0;

export function startAnimationLoop() {
  const engine = getEngine();
  if (!engine) return;

  function loop(time: number) {
    const dt = lastTime ? (time - lastTime) / 1000 : 0.016;
    lastTime = time;

    let currentScroll = 0;
    rawScroll.subscribe(v => currentScroll = v)();

    const frame = engine!.tick(currentScroll, dt);
    computedFrame.set(frame);

    // Auto-transition preloader
    if (frame.isPreloaderComplete) {
      send({ type: 'PRELOADER_COMPLETE' });
    }

    rafId = requestAnimationFrame(loop);
  }

  rafId = requestAnimationFrame(loop);
}

export function stopAnimationLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

// Derived stores for convenience
export const preloaderPct = derived(computedFrame, f => f.preloaderPct);
export const smoothScroll = derived(computedFrame, f => f.smoothY);
export const logoWidth = derived(computedFrame, f => f.logoW);
export const logoOffsetY = derived(computedFrame, f => f.logoY);
export const headerSlide = derived(computedFrame, f => f.headerSlide);
export const heroProgress = derived(computedFrame, f => f.heroProgress);
export const aboutLines = derived(computedFrame, f => f.aboutLines);
export const gridC = derived(computedFrame, f => f.gridC);
export const gridG = derived(computedFrame, f => f.gridG);
export const fps = derived(computedFrame, f => f.fps);
