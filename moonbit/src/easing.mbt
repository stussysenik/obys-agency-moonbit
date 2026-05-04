// Complete easing function library
// All standard easing curves computed natively in Moonbit

pub enum EasingType {
  Linear
  EaseInSine
  EaseOutSine
  EaseInOutSine
  EaseInQuad
  EaseOutQuad
  EaseInOutQuad
  EaseInCubic
  EaseOutCubic
  EaseInOutCubic
  EaseInQuart
  EaseOutQuart
  EaseInOutQuart
  EaseInQuint
  EaseOutQuint
  EaseInOutQuint
  EaseInExpo
  EaseOutExpo
  EaseInOutExpo
  EaseInCirc
  EaseOutCirc
  EaseInOutCirc
  EaseInBack
  EaseOutBack
  EaseInOutBack
}

fn c1_val() -> Double { 1.70158 }
fn c2_val() -> Double { c1_val() * 1.525 }

pub fn ease(t : Double, kind : EasingType) -> Double {
  let pi = 3.141592653589793
  match kind {
    Linear => t
    EaseInSine => 1.0 - @math.cos(t * pi / 2.0)
    EaseOutSine => @math.sin(t * pi / 2.0)
    EaseInOutSine => -(@math.cos(pi * t) - 1.0) / 2.0
    EaseInQuad => t * t
    EaseOutQuad => 1.0 - @math.pow(1.0 - t, 2.0)
    EaseInOutQuad => if t < 0.5 { 2.0 * t * t } else { 1.0 - @math.pow(-2.0 * t + 2.0, 2.0) / 2.0 }
    EaseInCubic => t * t * t
    EaseOutCubic => 1.0 - @math.pow(1.0 - t, 3.0)
    EaseInOutCubic => if t < 0.5 { 4.0 * t * t * t } else { 1.0 - @math.pow(-2.0 * t + 2.0, 3.0) / 2.0 }
    EaseInQuart => t * t * t * t
    EaseOutQuart => 1.0 - @math.pow(1.0 - t, 4.0)
    EaseInOutQuart => if t < 0.5 { 8.0 * t * t * t * t } else { 1.0 - @math.pow(-2.0 * t + 2.0, 4.0) / 2.0 }
    EaseInQuint => t * t * t * t * t
    EaseOutQuint => 1.0 - @math.pow(1.0 - t, 5.0)
    EaseInOutQuint => if t < 0.5 { 16.0 * t * t * t * t * t } else { 1.0 - @math.pow(-2.0 * t + 2.0, 5.0) / 2.0 }
    EaseInExpo => if t == 0.0 { 0.0 } else { @math.pow(2.0, 10.0 * t - 10.0) }
    EaseOutExpo => if t == 1.0 { 1.0 } else { 1.0 - @math.pow(2.0, -10.0 * t) }
    EaseInOutExpo => {
      if t == 0.0 { 0.0 } else if t == 1.0 { 1.0 } else if t < 0.5 {
        @math.pow(2.0, 20.0 * t - 10.0) / 2.0
      } else {
        (2.0 - @math.pow(2.0, -20.0 * t + 10.0)) / 2.0
      }
    }
    EaseInCirc => 1.0 - @math.pow(1.0 - @math.pow(t, 2.0), 0.5)
    EaseOutCirc => @math.pow(1.0 - @math.pow(t - 1.0, 2.0), 0.5)
    EaseInOutCirc => {
      if t < 0.5 {
        (1.0 - @math.pow(1.0 - @math.pow(2.0 * t, 2.0), 0.5)) / 2.0
      } else {
        (@math.pow(1.0 - @math.pow(-2.0 * t + 2.0, 2.0), 0.5) + 1.0) / 2.0
      }
    }
    EaseInBack => c2_val() * t * t * t - c1_val() * t * t
    EaseOutBack => 1.0 + c2_val() * @math.pow(t - 1.0, 3.0) + c1_val() * @math.pow(t - 1.0, 2.0)
    EaseInOutBack => {
      if t < 0.5 {
        (@math.pow(2.0 * t, 2.0) * ((c2_val() + 1.0) * 2.0 * t - c2_val())) / 2.0
      } else {
        (@math.pow(2.0 * t - 2.0, 2.0) * ((c2_val() + 1.0) * (t * 2.0 - 2.0) + c2_val()) + 2.0) / 2.0
      }
    }
  }
}
