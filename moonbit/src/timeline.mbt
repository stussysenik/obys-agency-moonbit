// Smooth scroll timeline engine
// Custom Lenis-like smooth scrolling built in Moonbit

pub struct ScrollTimeline {
  target : Double
  current : Double
  velocity : Double
  lerp_factor : Double
  max_scroll : Double
}

pub fn ScrollTimeline::new() -> ScrollTimeline {
  { target: 0.0, current: 0.0, velocity: 0.0, lerp_factor: 0.075, max_scroll: 0.0 }
}

pub fn ScrollTimeline::set_config(tl : ScrollTimeline, lerp : Double, max : Double) -> ScrollTimeline {
  { ..tl, lerp_factor: lerp, max_scroll: max }
}

pub fn ScrollTimeline::set_target(tl : ScrollTimeline, target : Double) -> ScrollTimeline {
  { ..tl, target: target }
}

pub fn ScrollTimeline::raf(tl : ScrollTimeline, dt : Double) -> ScrollTimeline {
  if tl.lerp_factor >= 1.0 {
    return { ..tl, current: tl.target, velocity: 0.0 }
  }
  let t_val = 1.0 - tl.lerp_factor
  let new_current = lerp(tl.current, tl.target, 1.0 - t_val)
  let new_velocity = if dt > 0.0 { (new_current - tl.current) / dt } else { 0.0 }
  let clamped = if tl.max_scroll > 0.0 {
    clamp(new_current, 0.0, tl.max_scroll)
  } else {
    new_current
  }
  { ..tl, current: clamped, velocity: new_velocity }
}

pub fn ScrollTimeline::get_progress(tl : ScrollTimeline, start : Double, end : Double) -> Double {
  normalize_scroll(tl.current, start, end)
}

pub fn calc_line_position(
  scroll_progress : Double,
  line_index : Int,
  _total_lines : Int,
  stagger : Double
) -> Double {
  let stagger_start = line_index.to_double() * stagger
  let stagger_end = stagger_start + 0.15
  let t_val = clamp(inverse_lerp(stagger_start, stagger_end, scroll_progress), 0.0, 1.0)
  lerp(102.0, 0.0, ease(t_val, EaseOutExpo))
}
