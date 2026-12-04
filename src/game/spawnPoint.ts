// Player spawn: beside the campfire of a pine-forest camp. Used for new runs and for the
// safe respawn after death. Saved runs keep their own saved position.
export const CAMP_SPAWN_FIRE = { gx: -88, gy: 168 }; // Pinewood Camp #33, nearest camp to the old clip spot (campfire tile)
// One tile east of the campfire: open dirt, clear of the tents, crates and log.
export const CAMP_SPAWN = { x: CAMP_SPAWN_FIRE.gx + 1.5, y: CAMP_SPAWN_FIRE.gy + 0.5 };
// New runs start at night (20:30). The day/night cycle runs as before from there.
export const NEW_RUN_START_MINUTES = 20 * 60 + 30;
