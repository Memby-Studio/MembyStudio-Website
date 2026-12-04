// MEMBY STUDIO — brand-adapted motion tokens
// Used by Motion (Framer Motion) + GSAP. Palette from kit de marca.
export const BRAND_COLORS = {
  oxfordBlue: "#0a1931",
  robinEggBlue: "#00c4cc",
  electricLime: "#b2ff13",
  copper: "#a97142",
  paynesGray: "#4a5568",
  white: "#ffffff",
  offWhite: "#f5f6f8",
} as const;

// Brand motion language: confident, smooth, not bouncy
export const BRAND_MOTION = {
  ease: {
    out: [0.22, 1, 0.36, 1] as [number, number, number, number],
    inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
    softSpring: { type: "spring", stiffness: 120, damping: 18, mass: 1 } as const,
  },
  duration: { fast: 0.2, base: 0.5, slow: 0.8, ambient: 16 },
  stagger: 0.15,
  rise: 24,
} as const;

// Reusable variants (Motion)
export const fadeUp = {
  hidden: { opacity: 0, y: BRAND_MOTION.rise },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: BRAND_MOTION.duration.slow, ease: BRAND_MOTION.ease.out },
  },
} as const;

export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: BRAND_MOTION.stagger, delayChildren: 0.1 },
  },
} as const;

// GSAP preset (brand-adapted)
export const gsapBrand = {
  ease: "sine.inOut",
  duration: 1.8,
  scale: 1.45,
} as const;
