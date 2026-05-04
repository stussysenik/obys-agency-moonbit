// Main engine - orchestrates the entire scene
// Entry point for WASM exports

struct Engine {
  timeline : ScrollTimeline
  frame : ComputedFrame
  viewport_w : Double
  viewport_h : Double
}

pub fn Engine::new() -> Engine {
  { timeline: ScrollTimeline::new(), frame: frame_new(), viewport_w: 1440.0, viewport_h: 900.0 }
}

pub fn Engine::tick(eng : Engine, raw_scroll : Double, dt : Double) -> Engine {
  let t1 = ScrollTimeline::set_target(eng.timeline, raw_scroll)
  let t2 = ScrollTimeline::raf(t1, dt)

  let (preloader_pct, preloader_x) = calculate_preloader_scene(t2.current)
  let (logo_w, logo_y) = calculate_logo_scene(t2.current, eng.viewport_w)
  let header_slide = calculate_header_scene(t2.current)
  let hero_progress = calculate_hero_scene(t2.current, eng.viewport_h)
  let about_lines = calculate_about_scene(t2.current, eng.viewport_h)
  let (grid_c, grid_g) = calculate_grid(eng.viewport_w)
  let fps = if dt > 0.0 { 1.0 / dt } else { 60.0 }

  {
    ..eng,
    timeline: t2,
    frame: {
      preloader_pct,
      preloader_x,
      raw_scroll,
      smooth_y: t2.current,
      logo_w,
      logo_y,
      header_slide,
      hero_progress,
      about_lines,
      grid_c,
      grid_g,
      fps,
      preloader_done: preloader_pct >= 1.0,
    },
  }
}

pub fn Engine::get_preloader_pct(eng : Engine) -> Double { eng.frame.preloader_pct }
pub fn Engine::get_preloader_x(eng : Engine) -> Double { eng.frame.preloader_x }
pub fn Engine::get_smooth_y(eng : Engine) -> Double { eng.frame.smooth_y }
pub fn Engine::get_logo_w(eng : Engine) -> Double { eng.frame.logo_w }
pub fn Engine::get_logo_y(eng : Engine) -> Double { eng.frame.logo_y }
pub fn Engine::get_header_slide(eng : Engine) -> Double { eng.frame.header_slide }
pub fn Engine::get_hero_progress(eng : Engine) -> Double { eng.frame.hero_progress }
pub fn Engine::get_about_line(eng : Engine, idx : Int) -> Double {
  if idx >= 0 && idx < eng.frame.about_lines.length() {
    eng.frame.about_lines[idx]
  } else {
    102.0
  }
}
pub fn Engine::get_grid_c(eng : Engine) -> Double { eng.frame.grid_c }
pub fn Engine::get_grid_g(eng : Engine) -> Double { eng.frame.grid_g }
pub fn Engine::get_fps(eng : Engine) -> Double { eng.frame.fps }
pub fn Engine::is_preloader_done(eng : Engine) -> Bool { eng.frame.preloader_done }

// Standalone utility functions for JS
pub fn engine_ease(t : Double, kind : Int) -> Double {
  let e = match kind {
    0 => Linear;      1 => EaseInSine;     2 => EaseOutSine;    3 => EaseInOutSine
    4 => EaseInQuad;  5 => EaseOutQuad;    6 => EaseInOutQuad
    7 => EaseInCubic; 8 => EaseOutCubic;   9 => EaseInOutCubic
    10 => EaseInQuart; 11 => EaseOutQuart;  12 => EaseInOutQuart
    13 => EaseInQuint; 14 => EaseOutQuint;  15 => EaseInOutQuint
    16 => EaseInExpo;  17 => EaseOutExpo;   18 => EaseInOutExpo
    19 => EaseInCirc;  20 => EaseOutCirc;   21 => EaseInOutCirc
    22 => EaseInBack;  23 => EaseOutBack;   24 => EaseInOutBack
    _ => Linear
  }
  ease(clamp(t, 0.0, 1.0), e)
}

pub fn engine_lerp(a : Double, b : Double, t : Double) -> Double { lerp(a, b, t) }
pub fn engine_clamp(x : Double, min : Double, max : Double) -> Double { clamp(x, min, max) }
pub fn engine_map_range(v : Double, i_min : Double, i_max : Double, o_min : Double, o_max : Double) -> Double {
  map_range(v, i_min, i_max, o_min, o_max)
}
pub fn engine_line_stagger(idx : Int, total : Int, progress : Double, stagger : Double) -> Double {
  calc_line_position(progress, idx, total, stagger)
}
