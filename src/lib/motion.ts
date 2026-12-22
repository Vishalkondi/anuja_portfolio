// Shared animation presets (plain objects, safe to pass from Server Components).
export const ease = [0.2, 0.7, 0.2, 1] as const;

/** Fade + slide up once when the element scrolls into view. */
export const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease, delay: i * 0.08 },
});

/** Lift a card on hover, press it down on tap. */
export const lift = {
  whileHover: { y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } },
  whileTap: { scale: 0.98 },
} as const;
