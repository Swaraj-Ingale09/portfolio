"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Preloader = dynamic(() => import("./Preloader"), { ssr: false });
const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });
const FloatingElements = dynamic(() => import("./FloatingElements"), { ssr: false });
const Chatbot = dynamic(() => import("./Chatbot"), { ssr: false });
const Mascot = dynamic(() => import("./Mascot"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export function BackgroundEnhancements() {
  const [showDesktopFx, setShowDesktopFx] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setShowDesktopFx(finePointer.matches && !reducedMotion.matches);
    };

    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
      <Preloader />
      {showDesktopFx && <CustomCursor />}
      {showDesktopFx && <ParticleCanvas />}
      {showDesktopFx && <FloatingElements />}
    </>
  );
}

export function InteractiveOverlays() {
  return (
    <>
      <Chatbot />
      <Mascot />
      <CommandPalette />
    </>
  );
}
