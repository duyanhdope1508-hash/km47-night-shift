// PROTOTYPE - NOT FOR PRODUCTION
// Question: Một ca đêm 10 phút toàn việc vặt có đủ đáng sợ chỉ nhờ vị khách thay đổi dần và âm thanh không?
// Date: 2026-12-06
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The shift: real seconds for 22:00 -> 06:00, and when each visit comes ----
  shift_seconds: { value: 600, min: 120, max: 1200, step: 10 },   // s, the whole night
  visit1_at: { value: 50, min: 10, max: 200, step: 5 },           // s, first visit (normal)
  visit2_at: { value: 195, min: 60, max: 400, step: 5 },          // s, second visit (wrong item, asks your name)
  visit3_at: { value: 345, min: 120, max: 500, step: 5 },         // s, third visit (no car, head tilted)
  hunt_at: { value: 490, min: 150, max: 1100, step: 5 },          // s, power cut and the hunt
  visit_gap_min: { value: 25, min: 0, max: 120, step: 5 },        // s, at least this long between visits
  dawn_time: { value: 5, min: 1, max: 15, step: 0.5 },            // s, from 06:00 to the ending screen

  // ---- The player ----
  walk_speed: { value: 2.2, min: 1, max: 5, step: 0.1 },          // m/s
  run_speed: { value: 4.3, min: 2, max: 8, step: 0.1 },           // m/s, holding Shift
  stamina_max: { value: 5, min: 1, max: 15, step: 0.5 },          // s of running
  stamina_regen: { value: 0.8, min: 0.1, max: 3, step: 0.1 },     // s of stamina back per s
  stamina_delay: { value: 1, min: 0, max: 4, step: 0.1 },         // s after running before it comes back
  turn_speed: { value: 2.4, min: 0.5, max: 5, step: 0.1 },        // rad/s, arrow keys
  mouse_sens: { value: 0.0025, min: 0.0005, max: 0.008, step: 0.0005 }, // rad per pixel
  reach: { value: 1.8, min: 1, max: 3, step: 0.1 },               // m, how far E reaches
  bob: { value: 0.035, min: 0, max: 0.1, step: 0.005 },           // m, head sway while walking (V turns it off)

  // ---- The customer ----
  customer_walk: { value: 1.25, min: 0.5, max: 3, step: 0.05 },   // m/s
  counter_grace: { value: 12, min: 3, max: 40, step: 1 },         // s away from the counter before rule 1 is broken

  // ---- The hunter (visit 4) ----
  hunter_walk: { value: 1.5, min: 0.5, max: 4, step: 0.1 },       // m/s while searching
  hunter_chase: { value: 3.5, min: 1.5, max: 6, step: 0.1 },      // m/s while chasing
  hunter_sight: { value: 9, min: 3, max: 20, step: 0.5 },         // m
  hunter_fov_deg: { value: 70, min: 30, max: 180, step: 5 },      // degrees, full cone
  hunter_catch: { value: 0.9, min: 0.4, max: 2, step: 0.05 },     // m
  hunter_chase_max: { value: 12, min: 4, max: 40, step: 1 },      // s of chasing before he backs off
  hunter_retreat: { value: 14, min: 4, max: 40, step: 1 },        // s he stays back in the dark
  hunter_search_time: { value: 6, min: 1, max: 15, step: 0.5 },   // s he looks around a spot
  hunter_check_time: { value: 4, min: 1, max: 10, step: 0.5 },    // s he stands at a hiding place
  noise_walk: { value: 4, min: 0, max: 12, step: 0.5 },           // m, how far walking is heard
  noise_run: { value: 11, min: 2, max: 25, step: 0.5 },           // m, how far running is heard
  noise_hide: { value: 5, min: 0, max: 15, step: 0.5 },           // m, opening a hiding place
  hide_check_after: { value: 22, min: 5, max: 60, step: 1 },      // s hidden in one place before he comes to look
  nerve_time: { value: 7, min: 1, max: 15, step: 0.5 },           // s you keep still with him close
  nerve_regen: { value: 0.35, min: 0, max: 2, step: 0.05 },       // per s, while he is away

  // ---- The look ----
  render_height: { value: 240, min: 120, max: 720, step: 10 },    // px, the low-res PS1 frame
  snap: { value: 120, min: 40, max: 400, step: 10 },              // vertex snap grid (half the frame height); needs a reload
  color_levels: { value: 28, min: 4, max: 64, step: 1 },          // colour steps per channel for the dither
  fog_base: { value: 0.045, min: 0, max: 0.2, step: 0.005 },      // fog density at the start
  fog_step: { value: 0.012, min: 0, max: 0.05, step: 0.001 },     // added per visit: the dark thickens
};
