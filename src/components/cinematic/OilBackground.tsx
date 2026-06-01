"use client";

import { Canvas } from "@react-three/fiber";
import { OilOcean } from "./OilOcean";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function OilBackground() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        className="fixed inset-0 z-0"
        style={{ background: "#050508" }}
        aria-hidden
      />
    );
  }

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
          depth: false,
        }}
        dpr={[1, 1.5]}
        frameloop="always"
        camera={{ position: [0, 0, 1] }}
        style={{ width: "100%", height: "100%" }}
      >
        <OilOcean />
      </Canvas>
    </div>
  );
}
