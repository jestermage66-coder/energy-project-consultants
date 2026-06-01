"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

export function registerGSAPPlugins() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase);
}

export const ease = {
  cinematic: "power4.inOut",
  reveal: "power3.out",
  enter: "power2.out",
  exit: "power2.in",
  smooth: "expo.inOut",
};

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 1.0,
  cinematic: 1.6,
  epic: 2.4,
};

export { gsap, ScrollTrigger, ScrollToPlugin, CustomEase };
