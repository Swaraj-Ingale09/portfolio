"use client";

import { useEffect, useRef, useCallback } from "react";

type CursorMode = "default" | "text" | "link" | "image" | "expand";

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest("[data-cursor-expand]")) return "expand";
  if (target.closest("input, textarea, [data-cursor-text]")) return "text";
  if (target.closest("img, [data-cursor-image], .profile-img")) return "image";
  if (target.closest("a, button, [data-hover]")) return "link";
  return "default";
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -120, y: -120 });
  const ringPos = useRef({ x: -120, y: -120 });
  const trailsRef = useRef<HTMLDivElement[]>([]);

  const setMode = useCallback((m: CursorMode) => {
    const el = ringRef.current;
    if (!el) return;
    el.classList.remove("hover", "text", "link", "image", "expand");
    if (m !== "default") el.classList.add(m);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const container = document.createElement("div");
    container.setAttribute("aria-hidden", "true");
    container.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:99997;overflow:hidden;";
    document.body.appendChild(container);

    const trailEls: HTMLDivElement[] = [];
    for (let i = 0; i < 6; i++) {
      const el = document.createElement("div");
      const size = 5 - i * 0.6;
      el.style.cssText = `width:${size}px;height:${size}px;background:rgba(184,149,106,${0.36 - i * 0.05});position:fixed;top:0;left:0;pointer-events:none;border-radius:50%;z-index:${99997 - i};will-change:transform;transform:translate3d(-120px,-120px,0) translate(-50%,-50%);`;
      container.appendChild(el);
      trailEls.push(el);
    }
    trailsRef.current = trailEls;

    const trailPos = Array.from({ length: 6 }, () => ({ x: -120, y: -120 }));
    let rafId = 0;
    let disposed = false;

    const handleMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    // Single delegated listener avoids MutationObserver listener leaks.
    const handleOver = (e: MouseEvent) => {
      setMode(resolveCursorMode(e.target));
    };

    const handleLeaveWindow = () => {
      setMode("default");
    };

    const animate = () => {
      if (disposed) return;
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.14;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      for (let i = 0; i < trailPos.length; i++) {
        const target = i === 0 ? ringPos.current : trailPos[i - 1];
        const pos = trailPos[i];
        pos.x += (target.x - pos.x) * (0.22 - i * 0.02);
        pos.y += (target.y - pos.y) * (0.22 - i * 0.02);
        const node = trailsRef.current[i];
        if (node) {
          node.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeaveWindow);
      window.cancelAnimationFrame(rafId);
      trailsRef.current = [];
      container.remove();
    };
  }, [setMode]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" style={{ top: 0, left: 0, willChange: "transform" }} />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" style={{ top: 0, left: 0, willChange: "transform" }} />
    </>
  );
}
