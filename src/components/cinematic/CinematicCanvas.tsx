"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CinematicCanvasProps {
  children: React.ReactNode;
  className?: string;
  dpr?: [number, number];
}

export default function CinematicCanvas({
  children,
  className = "",
  dpr = [1, 2],
}: CinematicCanvasProps) {
  const reducedMotion = useReducedMotion();

  return (
    <Canvas
      className={className}
      dpr={reducedMotion ? [1, 1] : dpr}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0, 0, 5], fov: 50, near: 0.1, far: 1000 }}
      frameloop="always"
    >
      <PerformanceMonitor>
        <Suspense fallback={null}>{children}</Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
}
