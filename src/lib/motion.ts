/**
 * Unified Hikaru Motion Design System
 * Consistent timing, curves, springs, and scroll thresholds across all routes.
 */

export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  gsapEditorial: "power3.out",
};

export const MOTION_DURATIONS = {
  instant: 0.16,
  fast: 0.22,
  base: 0.32,
  medium: 0.5,
  slow: 0.75,
  heroPortrait: 0.85,
} as const;

export const MOTION_SPRINGS = {
  snappy: { type: "spring" as const, stiffness: 420, damping: 32 },
  gentle: { type: "spring" as const, stiffness: 280, damping: 26 },
  bubble: { type: "spring" as const, stiffness: 360, damping: 22 },
};

export const MOTION_STAGGER = {
  words: 0.032,
  lines: 0.06,
  cards: 0.08,
  items: 0.025,
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 86%",
  once: true,
} as const;
