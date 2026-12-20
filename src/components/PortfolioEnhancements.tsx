"use client";

import dynamic from "next/dynamic";

const Preloader = dynamic(() => import("./Preloader"), { ssr: false });
const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });
const FloatingElements = dynamic(() => import("./FloatingElements"), { ssr: false });
const Chatbot = dynamic(() => import("./Chatbot"), { ssr: false });
const Mascot = dynamic(() => import("./Mascot"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export function BackgroundEnhancements() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ParticleCanvas />
      <FloatingElements />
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
