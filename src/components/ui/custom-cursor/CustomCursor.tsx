"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import "./custom-cursor.css";

const ACTIVE_CLASS = "custom-cursor-active";
const RETICLE_SIZE = 24;
const HOVER_PADDING = 6;
const TARGET_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  '[role="button"]:not([aria-disabled="true"])',
  "[data-cursor-target]",
  'input[type="submit"]:not(:disabled)',
  'input[type="button"]:not(:disabled)',
  "summary",
].join(", ");

function findCursorTarget(node: EventTarget | null): HTMLElement | null {
  if (!(node instanceof Element)) return null;
  const candidate = node.closest<HTMLElement>(TARGET_SELECTOR);
  if (!candidate || candidate.hasAttribute("data-cursor-ignore")) {
    return null;
  }
  return candidate;
}

export function CustomCursor() {
  const pathname = usePathname();
  const bracketsRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapability = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle(ACTIVE_CLASS, shouldEnable);
    };

    syncCapability();
    pointerQuery.addEventListener("change", syncCapability);
    motionQuery.addEventListener("change", syncCapability);

    return () => {
      pointerQuery.removeEventListener("change", syncCapability);
      motionQuery.removeEventListener("change", syncCapability);
      document.documentElement.classList.remove(ACTIVE_CLASS);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const bracketsEl = bracketsRef.current;
    const dotEl = dotRef.current;
    if (!bracketsEl || !dotEl) return;

    let rafId: number | null = null;
    let contractTimer: number | null = null;
    let latestX = 0;
    let latestY = 0;
    let hasPointerPosition = false;
    let isVisible = false;
    let activeTarget: HTMLElement | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const getZoomScale = () => {
      const rawZoom = getComputedStyle(document.documentElement).zoom;
      const parsed = parseFloat(rawZoom);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    };

    let zoomScale = getZoomScale();

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      const value = visible ? "true" : "false";
      bracketsEl.dataset.visible = value;
      dotEl.dataset.visible = value;
    };

    const positionBracketsToTarget = (target: HTMLElement) => {
      if (!target.isConnected) {
        unlockTarget();
        return;
      }
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        unlockTarget();
        return;
      }
      const x = (rect.left - HOVER_PADDING) / zoomScale;
      const y = (rect.top - HOVER_PADDING) / zoomScale;
      const w = (rect.width + HOVER_PADDING * 2) / zoomScale;
      const h = (rect.height + HOVER_PADDING * 2) / zoomScale;

      bracketsEl.style.width = `${w}px`;
      bracketsEl.style.height = `${h}px`;
      bracketsEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const positionFreeReticle = () => {
      const x = latestX / zoomScale;
      const y = latestY / zoomScale;

      dotEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      if (activeTarget) {
        positionBracketsToTarget(activeTarget);
      } else {
        bracketsEl.style.width = `${RETICLE_SIZE}px`;
        bracketsEl.style.height = `${RETICLE_SIZE}px`;
        bracketsEl.style.transform = `translate3d(${x - RETICLE_SIZE / 2}px, ${y - RETICLE_SIZE / 2}px, 0)`;
      }
    };

    const applyFrame = () => {
      rafId = null;
      if (!hasPointerPosition) return;
      positionFreeReticle();
      setVisibility(true);
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const lockTarget = (target: HTMLElement) => {
      if (activeTarget === target) return;
      if (contractTimer !== null) {
        window.clearTimeout(contractTimer);
        contractTimer = null;
      }
      resizeObserver?.disconnect();

      activeTarget = target;
      bracketsEl.dataset.contracting = "false";
      bracketsEl.dataset.locked = "true";
      dotEl.dataset.locked = "true";

      resizeObserver = new ResizeObserver(() => {
        if (activeTarget === target) {
          scheduleRender();
        }
      });
      resizeObserver.observe(target);
      scheduleRender();
    };

    const unlockTarget = () => {
      if (!activeTarget) return;
      activeTarget = null;
      resizeObserver?.disconnect();
      resizeObserver = null;

      bracketsEl.dataset.locked = "false";
      bracketsEl.dataset.contracting = "true";
      dotEl.dataset.locked = "false";

      if (contractTimer !== null) {
        window.clearTimeout(contractTimer);
      }
      contractTimer = window.setTimeout(() => {
        bracketsEl.dataset.contracting = "false";
        contractTimer = null;
      }, 220);

      scheduleRender();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        unlockTarget();
        setVisibility(false);
        return;
      }
      latestX = event.clientX;
      latestY = event.clientY;
      hasPointerPosition = true;
      scheduleRender();
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const nextTarget = findCursorTarget(event.target);
      if (nextTarget) {
        lockTarget(nextTarget);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!activeTarget) return;
      const nextTarget = findCursorTarget(event.relatedTarget);
      if (nextTarget === activeTarget) return;
      if (nextTarget) {
        lockTarget(nextTarget);
      } else {
        unlockTarget();
      }
    };

    const hideCursor = () => {
      unlockTarget();
      setVisibility(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    const handleScroll = () => {
      if (activeTarget) {
        scheduleRender();
      }
    };

    const handleResize = () => {
      zoomScale = getZoomScale();
      if (activeTarget) {
        scheduleRender();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.documentElement.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (contractTimer !== null) window.clearTimeout(contractTimer);
      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
      document.documentElement.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled, pathname]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div
        ref={bracketsRef}
        className="td-cursor-layer td-cursor-layer--brackets"
        data-visible="false"
        data-locked="false"
        data-contracting="false"
        aria-hidden="true"
      >
        <span className="td-cursor-corner td-cursor-corner--tl" />
        <span className="td-cursor-corner td-cursor-corner--tr" />
        <span className="td-cursor-corner td-cursor-corner--bl" />
        <span className="td-cursor-corner td-cursor-corner--br" />
      </div>
      <div
        ref={dotRef}
        className="td-cursor-layer td-cursor-layer--dot"
        data-visible="false"
        data-locked="false"
        aria-hidden="true"
      >
        <span className="td-cursor-dot" />
      </div>
    </>
  );
}
