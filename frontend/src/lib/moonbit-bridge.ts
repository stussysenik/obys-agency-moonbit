// Moonbit WASM Bridge - loads and manages the Moonbit engine
// Compiled from moonbit/src/engine/main.mbt using `moon build --target wasm`

type WasiInstance = {
  exports: {
    memory: WebAssembly.Memory;
    _start: () => void;
    obys_agency_core_engine_create_engine: () => number;
    obys_agency_core_engine_engine_tick: (ptr: number, raw_scroll: number, dt: number) => void;
    obys_agency_core_engine_engine_get_preloader_pct: (ptr: number) => number;
    obys_agency_core_engine_engine_get_preloader_x: (ptr: number) => number;
    obys_agency_core_engine_engine_get_smooth_scroll: (ptr: number) => number;
    obys_agency_core_engine_engine_get_logo_width: (ptr: number) => number;
    obys_agency_core_engine_engine_get_logo_y: (ptr: number) => number;
    obys_agency_core_engine_engine_get_header_slide: (ptr: number) => number;
    obys_agency_core_engine_engine_get_hero_progress: (ptr: number) => number;
    obys_agency_core_engine_engine_get_about_line: (ptr: number, index: number) => number;
    obys_agency_core_engine_engine_get_grid_c: (ptr: number) => number;
    obys_agency_core_engine_engine_get_grid_g: (ptr: number) => number;
    obys_agency_core_engine_engine_get_fps: (ptr: number) => number;
    obys_agency_core_engine_engine_is_preloader_complete: (ptr: number) => number;
    obys_agency_core_engine_ease_value: (t: number, easing_type: number) => number;
    obys_agency_core_engine_lerp: (a: number, b: number, t: number) => number;
    obys_agency_core_engine_clamp: (x: number, min: number, max: number) => number;
    obys_agency_core_engine_map_range: (v: number, iMin: number, iMax: number, oMin: number, oMax: number) => number;
    obys_agency_core_engine_line_stagger: (idx: number, total: number, progress: number, stagger: number) => number;
  };
};

export type MoonbitEngine = {
  tick: (scroll: number, dt: number) => MoonbitComputedFrame;
  getPreloaderPct: () => number;
  getPreloaderX: () => number;
  getSmoothScroll: () => number;
  getLogoWidth: () => number;
  getLogoY: () => number;
  getHeaderSlide: () => number;
  getHeroProgress: () => number;
  getAboutLine: (index: number) => number;
  getGridC: () => number;
  getGridG: () => number;
  getFps: () => number;
  isPreloaderComplete: () => boolean;
  easeValue: (t: number, easingType: number) => number;
  lerp: (a: number, b: number, t: number) => number;
  clamp: (x: number, min: number, max: number) => number;
  mapRange: (v: number, iMin: number, iMax: number, oMin: number, oMax: number) => number;
  lineStagger: (idx: number, total: number, progress: number, stagger?: number) => number;
};

export type MoonbitComputedFrame = {
  preloaderPct: number;
  preloaderX: number;
  scrollY: number;
  smoothY: number;
  logoW: number;
  logoY: number;
  headerSlide: number;
  heroProgress: number;
  aboutLines: number[];
  gridC: number;
  gridG: number;
  fps: number;
  isPreloaderComplete: boolean;
};

let engine: MoonbitEngine | null = null;

export async function initMoonbit(): Promise<MoonbitEngine> {
  if (engine) return engine;

  try {
    // Load the Moonbit WASM module
    const wasmModule = await WebAssembly.instantiateStreaming(
      fetch('/obys_engine.wasm')
    );

    const instance = wasmModule.instance as WasiInstance;
    const wasm = instance.exports;
    const enginePtr = wasm.obys_agency_core_engine_create_engine();

    engine = {
      tick(scroll: number, dt: number): MoonbitComputedFrame {
        wasm.obys_agency_core_engine_engine_tick(enginePtr, scroll, dt);
        return {
          preloaderPct: wasm.obys_agency_core_engine_engine_get_preloader_pct(enginePtr),
          preloaderX: wasm.obys_agency_core_engine_engine_get_preloader_x(enginePtr),
          scrollY: scroll,
          smoothY: wasm.obys_agency_core_engine_engine_get_smooth_scroll(enginePtr),
          logoW: wasm.obys_agency_core_engine_engine_get_logo_width(enginePtr),
          logoY: wasm.obys_agency_core_engine_engine_get_logo_y(enginePtr),
          headerSlide: wasm.obys_agency_core_engine_engine_get_header_slide(enginePtr),
          heroProgress: wasm.obys_agency_core_engine_engine_get_hero_progress(enginePtr),
          aboutLines: [0, 1, 2, 3, 4].map(i =>
            wasm.obys_agency_core_engine_engine_get_about_line(enginePtr, i)
          ),
          gridC: wasm.obys_agency_core_engine_engine_get_grid_c(enginePtr),
          gridG: wasm.obys_agency_core_engine_engine_get_grid_g(enginePtr),
          fps: wasm.obys_agency_core_engine_engine_get_fps(enginePtr),
          isPreloaderComplete: wasm.obys_agency_core_engine_engine_is_preloader_complete(enginePtr) === 1,
        };
      },
      getPreloaderPct: () => wasm.obys_agency_core_engine_engine_get_preloader_pct(enginePtr),
      getPreloaderX: () => wasm.obys_agency_core_engine_engine_get_preloader_x(enginePtr),
      getSmoothScroll: () => wasm.obys_agency_core_engine_engine_get_smooth_scroll(enginePtr),
      getLogoWidth: () => wasm.obys_agency_core_engine_engine_get_logo_width(enginePtr),
      getLogoY: () => wasm.obys_agency_core_engine_engine_get_logo_y(enginePtr),
      getHeaderSlide: () => wasm.obys_agency_core_engine_engine_get_header_slide(enginePtr),
      getHeroProgress: () => wasm.obys_agency_core_engine_engine_get_hero_progress(enginePtr),
      getAboutLine: (i: number) => wasm.obys_agency_core_engine_engine_get_about_line(enginePtr, i),
      getGridC: () => wasm.obys_agency_core_engine_engine_get_grid_c(enginePtr),
      getGridG: () => wasm.obys_agency_core_engine_engine_get_grid_g(enginePtr),
      getFps: () => wasm.obys_agency_core_engine_engine_get_fps(enginePtr),
      isPreloaderComplete: () => wasm.obys_agency_core_engine_engine_is_preloader_complete(enginePtr) === 1,
      easeValue: (t: number, e: number) => wasm.obys_agency_core_engine_ease_value(t, e),
      lerp: (a: number, b: number, t: number) => wasm.obys_agency_core_engine_lerp(a, b, t),
      clamp: (x: number, min: number, max: number) => wasm.obys_agency_core_engine_clamp(x, min, max),
      mapRange: (v: number, iMin: number, iMax: number, oMin: number, oMax: number) =>
        wasm.obys_agency_core_engine_map_range(v, iMin, iMax, oMin, oMax),
      lineStagger: (idx: number, total: number, progress: number, stagger = 0.05) =>
        wasm.obys_agency_core_engine_line_stagger(idx, total, progress, stagger),
    };

    return engine;
  } catch (e) {
    console.log('Moonbit WASM not available, using JS fallback engine');
    engine = createFallbackEngine();
    return engine;
  }
}

export function getEngine(): MoonbitEngine | null {
  return engine;
}

// JS fallback engine - mirrors the Moonbit implementation in pure JS
function createFallbackEngine(): MoonbitEngine {
  let state = {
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
  };

  const easeOutExpo = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

  return {
    tick(scroll: number, dt: number) {
      const smoothTarget = scroll;
      const smooth = lerp(state.smoothY, smoothTarget, 0.075);

      const preloaderPct = clamp(scroll / 100, 0, 1);
      const isDone = preloaderPct >= 1;

      const logoW = lerp(13, 10, clamp(scroll / 300, 0, 1));
      const logoY = lerp(0, -20, clamp(scroll / 300, 0, 1));
      const headerSlide = lerp(110, 0, easeOutExpo(clamp(scroll / 200, 0, 1)));

      const heroProgress = clamp((scroll - 450) / 900, 0, 1);

      const aboutLines = [0, 1, 2, 3, 4].map((_, i) => {
        const sectionProgress = clamp((scroll - 1800) / 1200, 0, 1);
        const staggerStart = i * 0.08;
        const staggerEnd = staggerStart + 0.15;
        const local = clamp((sectionProgress - staggerStart) / (staggerEnd - staggerStart), 0, 1);
        return lerp(102, 0, easeOutExpo(local));
      });

      state = {
        preloaderPct,
        preloaderX: lerp(-101, 0, preloaderPct),
        scrollY: scroll,
        smoothY: smooth,
        logoW,
        logoY,
        headerSlide,
        heroProgress,
        aboutLines,
        gridC: 90,
        gridG: 28,
        fps: dt > 0 ? 1 / dt : 60,
        isPreloaderComplete: isDone,
      };

      return state;
    },
    getPreloaderPct: () => state.preloaderPct,
    getPreloaderX: () => state.preloaderX,
    getSmoothScroll: () => state.smoothY,
    getLogoWidth: () => state.logoW,
    getLogoY: () => state.logoY,
    getHeaderSlide: () => state.headerSlide,
    getHeroProgress: () => state.heroProgress,
    getAboutLine: (i: number) => state.aboutLines[i] ?? 102,
    getGridC: () => state.gridC,
    getGridG: () => state.gridG,
    getFps: () => state.fps,
    isPreloaderComplete: () => state.isPreloaderComplete,
    easeValue: (t: number, easingType: number) => {
      switch (easingType) {
        case 17: return easeOutExpo(clamp(t, 0, 1));
        default: return clamp(t, 0, 1);
      }
    },
    lerp,
    clamp,
    mapRange: (v: number, iMin: number, iMax: number, oMin: number, oMax: number) =>
      lerp(oMin, oMax, (v - iMin) / (iMax - iMin)),
    lineStagger: (idx: number, total: number, progress: number, stagger = 0.05) => {
      const staggerStart = idx * stagger;
      const range = Math.max(total * stagger, 0.001);
      const local = clamp((progress - staggerStart) / range, 0, 1);
      return lerp(102, 0, easeOutExpo(local));
    },
  };
}
