"use client";

import { ease, duration } from "./index";

export const fadeUp = {
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0, duration: duration.slow, ease: ease.reveal },
};

export const fadeIn = {
  from: { opacity: 0 },
  to: { opacity: 1, duration: duration.base, ease: ease.enter },
};

export const slideInLeft = {
  from: { opacity: 0, x: -60 },
  to: { opacity: 1, x: 0, duration: duration.slow, ease: ease.reveal },
};

export const slideInRight = {
  from: { opacity: 0, x: 60 },
  to: { opacity: 1, x: 0, duration: duration.slow, ease: ease.reveal },
};

export const scaleReveal = {
  from: { opacity: 0, scale: 0.92 },
  to: { opacity: 1, scale: 1, duration: duration.cinematic, ease: ease.smooth },
};

export const cinematicEntrance = {
  from: { opacity: 0, y: 80, filter: "blur(12px)" },
  to: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: duration.cinematic,
    ease: ease.cinematic,
  },
};

export const staggerChildren = {
  each: 0.12,
  from: "start" as const,
};
