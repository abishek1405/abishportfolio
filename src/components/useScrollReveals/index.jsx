// src/hooks/useScrollReveal.js
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0,
            transition: { duration: 0.6, ease: "easeOut" } }
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show:   { opacity: 1, x: 0,
            transition: { duration: 0.6, ease: "easeOut" } }
}

export const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show:   { opacity: 1, x: 0,
            transition: { duration: 0.6, ease: "easeOut" } }
}

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.88 },
  show:   { opacity: 1, scale: 1,
            transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } }
}

// For grids — parent triggers children one by one
export const staggerContainer = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } }
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0,
            transition: { duration: 0.5, ease: "easeOut" } }
}

// Shared viewport config — "once:true" means animation only plays once, not every scroll
export const viewport = { once: true, amount: 0.2 }