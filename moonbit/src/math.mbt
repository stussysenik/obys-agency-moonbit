// Math utilities - base layer for all computations

pub fn lerp(a : Double, b : Double, t : Double) -> Double {
  a + (b - a) * t
}

pub fn clamp(x : Double, min : Double, max : Double) -> Double {
  if x < min { min } else if x > max { max } else { x }
}

pub fn inverse_lerp(a : Double, b : Double, v : Double) -> Double {
  (v - a) / (b - a)
}

pub fn map_range(
  value : Double,
  in_min : Double,
  in_max : Double,
  out_min : Double,
  out_max : Double
) -> Double {
  lerp(out_min, out_max, inverse_lerp(in_min, in_max, value))
}

pub fn normalize_scroll(
  scroll_y : Double,
  element_top : Double,
  element_height : Double
) -> Double {
  clamp(inverse_lerp(element_top, element_top + element_height, scroll_y), 0.0, 1.0)
}
