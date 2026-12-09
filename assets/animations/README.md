# Sakhile motion integration

The homepage now reacts to the section most visible in the viewport. It updates a live text cue and uses a short, restrained CSS scene movement for welcome, explore, build, showcase, team, plan and contact moments. The motion is driven by `IntersectionObserver` in `character-motion.js` and styled in `character-motion.css`.

## Important distinction

The available approved character master is a still image. Existing files in `sakhile-chiliza/` include GIF pose studies/montages, but they have not been verified as clean, action-specific frame sequences. The current effect moves the scene/still slightly; it does not invent a walking, typing, talking or waving pose. See `assets/animations/sakhile-scene-cues.json`.

To add true actions later, upload reviewed individual transparent frames or sprite sheets with frame order, action, frame rate, loop and static fallback metadata. The same section-to-action interface can then select genuine sequences. Respect reduced-motion and mobile performance.
