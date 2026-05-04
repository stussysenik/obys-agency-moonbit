// State management for the entire site
// Page sections, transitions, and computed state

pub enum PageSection {
  Preloader
  Intro
  HeroWork
  About
  Portfolio
  Contact
}

pub struct ComputedFrame {
  // Preloader
  preloader_pct : Double
  preloader_x : Double
  // Scroll
  raw_scroll : Double
  smooth_y : Double
  // Logo
  logo_w : Double
  logo_y : Double
  // Header
  header_slide : Double
  // Hero
  hero_progress : Double
  // About
  about_lines : Array[Double]
  // Grid
  grid_c : Double
  grid_g : Double
  // Performance
  fps : Double
  // Flags
  preloader_done : Bool
}

pub fn frame_new() -> ComputedFrame {
  let lines = Array::new(capacity=6)
  for _i = 0; _i < 6; _i = _i + 1 { lines.push(102.0) }
  {
    preloader_pct: 0.0,
    preloader_x: -101.0,
    raw_scroll: 0.0,
    smooth_y: 0.0,
    logo_w: 13.0,
    logo_y: 0.0,
    header_slide: 110.0,
    hero_progress: 0.0,
    about_lines: lines,
    grid_c: 90.0,
    grid_g: 28.0,
    fps: 60.0,
    preloader_done: false,
  }
}

pub fn calculate_grid(view_width : Double) -> (Double, Double) {
  let m_x = 28.0
  let gap = 28.0
  let cols : Double = 12.0
  let cw = (view_width - (m_x * 2.0 + gap * (cols - 1.0))) / cols
  (cw, gap)
}

pub fn calculate_preloader_scene(scroll : Double) -> (Double, Double) {
  let pct = clamp(scroll / 100.0, 0.0, 1.0)
  let done = pct >= 0.95
  let eased = if done { 1.0 } else { ease(pct / 0.95, EaseInOutSine) }
  (eased, lerp(-101.0, 0.0, eased))
}

pub fn calculate_logo_scene(scroll : Double, view_width : Double) -> (Double, Double) {
  let progress = clamp(scroll / 300.0, 0.0, 1.0)
  let eased = ease(progress, EaseOutExpo)
  let w = lerp(13.0, if view_width < 900.0 { 8.0 } else { 10.0 }, eased)
  let y = lerp(0.0, -20.0, eased)
  (w, y)
}

pub fn calculate_header_scene(scroll : Double) -> Double {
  let progress = clamp(scroll / 200.0, 0.0, 1.0)
  lerp(110.0, 0.0, ease(progress, EaseOutExpo))
}

pub fn calculate_hero_scene(scroll : Double, view_height : Double) -> Double {
  let start = view_height * 0.5
  let end = view_height * 2.0
  normalize_scroll(scroll, start, end)
}

pub fn calculate_about_scene(scroll : Double, view_height : Double) -> Array[Double] {
  let start = view_height * 2.0
  let end = view_height * 3.5
  let progress = normalize_scroll(scroll, start, end)
  let lines = Array::new(capacity=6)
  for i = 0; i < 6; i = i + 1 {
    let y = calc_line_position(progress, i, 6, 0.06)
    lines.push(y)
  }
  lines
}
