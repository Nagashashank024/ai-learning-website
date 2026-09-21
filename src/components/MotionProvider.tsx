"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface MotionCtx {
  reduced: boolean;
  setReduced: (v: boolean) => void;
}

const Ctx = createContext<MotionCtx>({ reduced: false, setReduced: () => {} });

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReducedState] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("apex:reduced-motion");
    if (stored !== null) {
      setReducedState(stored === "true");
    } else if (typeof window !== "undefined" && window.matchMedia) {
      setReducedState(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const setReduced = (v: boolean) => {
    setReducedState(v);
    localStorage.setItem("apex:reduced-motion", String(v));
  };

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reduced);
  }, [reduced]);

  return <Ctx.Provider value={{ reduced, setReduced }}>{children}</Ctx.Provider>;
}

export function useReducedMotion() {
  return useContext(Ctx);
}
