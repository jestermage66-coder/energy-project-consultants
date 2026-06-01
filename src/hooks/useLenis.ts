"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function useLenis(
  callback?: (lenis: Lenis) => void,
  deps: React.DependencyList = []
) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const handler = (e: CustomEvent<{ lenis: Lenis }>) => {
      callbackRef.current?.(e.detail.lenis);
    };

    window.addEventListener("lenis" as keyof WindowEventMap, handler as EventListener);
    return () => {
      window.removeEventListener("lenis" as keyof WindowEventMap, handler as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
