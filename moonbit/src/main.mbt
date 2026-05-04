// Main entry point for WASM compilation
// References all exported functions to prevent dead-code elimination

fn main {
  let eng = Engine::new()
  let eng2 = Engine::tick(eng, 0.0, 0.016)

  let _pct = Engine::get_preloader_pct(eng2)
  let _x = Engine::get_preloader_x(eng2)
  let _sy = Engine::get_smooth_y(eng2)
  let _lw = Engine::get_logo_w(eng2)
  let _ly = Engine::get_logo_y(eng2)
  let _hs = Engine::get_header_slide(eng2)
  let _hp = Engine::get_hero_progress(eng2)
  let _al = Engine::get_about_line(eng2, 0)
  let _gc = Engine::get_grid_c(eng2)
  let _gg = Engine::get_grid_g(eng2)
  let _fps = Engine::get_fps(eng2)
  let _done = Engine::is_preloader_done(eng2)

  let _e = engine_ease(0.5, 17)
  let _l = engine_lerp(0.0, 100.0, 0.5)
  let _c = engine_clamp(50.0, 0.0, 100.0)
  let _mr = engine_map_range(0.5, 0.0, 1.0, 0.0, 100.0)
  let _ls = engine_line_stagger(2, 6, 0.5, 0.06)
}
