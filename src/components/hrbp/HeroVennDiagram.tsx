"use client";

import React, { useEffect, useRef, useState } from "react";
import { Building2, Layers, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type NodeId = "business" | "people" | "org";

interface VennNode {
  id: NodeId;
  label: string;
  shortLabel: string;
  detail: string;
  icon: typeof Building2;
}

const VENN_NODES: VennNode[] = [
  {
    id: "business",
    label: "Business priorities",
    shortLabel: "Business",
    detail: "workforce planning aligned to goals",
    icon: Building2,
  },
  {
    id: "people",
    label: "People",
    shortLabel: "People",
    detail: "leadership, performance, employee relations",
    icon: Users,
  },
  {
    id: "org",
    label: "Organisational effectiveness",
    shortLabel: "Org.",
    detail: "structure, roles, capability",
    icon: Layers,
  },
];

export function HeroVennDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<NodeId | null>(null);
  const [hoveredId, setHoveredId] = useState<NodeId | null>(null);

  const displayId = hoveredId ?? activeId;
  const activeNode = VENN_NODES.find((n) => n.id === displayId) ?? null;

  const handleToggle = (id: NodeId) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  // Smooth desktop mouse parallax (max 6px shift, smooth lerp). Disabled on touch & reduced motion.
  useEffect(() => {
    const container = containerRef.current;
    const layer = parallaxRef.current;
    if (!container || !layer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (prefersReduced || !isFinePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const rotY = (currentX / 6) * 2.2;
      const rotX = -(currentY / 6) * 2.2;
      layer.style.transform = `perspective(900px) translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      if (
        Math.abs(targetX - currentX) > 0.03 ||
        Math.abs(targetY - currentY) > 0.03
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-6, Math.min(6, nx * 6));
      targetY = Math.max(-6, Math.min(6, ny * 6));
      start();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const circleStateClass = (id: NodeId) => {
    if (!displayId) return "opacity-100 scale-100";
    if (displayId === id) return "opacity-100 scale-[1.04] z-20";
    return "opacity-45 scale-[0.98] z-0";
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[380px] aspect-square mx-auto select-none"
      aria-label="Interactive HRBP alignment diagram connecting Business priorities, People, and Organisational effectiveness"
    >
      <div
        ref={parallaxRef}
        className="relative h-full w-full will-change-transform"
      >
        {/* Top circle: Business priorities */}
        <div
          className="venn-enter absolute top-2 left-1/2 -translate-x-1/2 h-[56%] w-[56%]"
          style={{ animationDelay: "120ms" }}
        >
          <div className="venn-float-a h-full w-full">
            <button
              type="button"
              aria-pressed={activeId === "business"}
              onClick={() => handleToggle("business")}
              onMouseEnter={() => setHoveredId("business")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("business")}
              onBlur={() => setHoveredId(null)}
              className={cn(
                "flex h-full w-full flex-col items-center justify-start rounded-full border border-[#0066FF]/25 bg-[#0066FF]/12 pt-7 sm:pt-8 text-center backdrop-blur-[2px] cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#0066FF]",
                displayId === "business" &&
                  "border-[#0066FF]/60 bg-[#0066FF]/20 shadow-[0_14px_34px_-12px_rgba(0,102,255,0.35)]",
                circleStateClass("business")
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0066FF] shadow-xs">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-2 max-w-[120px] text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                Business priorities
              </span>
            </button>
          </div>
        </div>

        {/* Bottom-left circle: People */}
        <div
          className="venn-enter absolute bottom-4 left-2 h-[56%] w-[56%]"
          style={{ animationDelay: "260ms" }}
        >
          <div className="venn-float-b h-full w-full">
            <button
              type="button"
              aria-pressed={activeId === "people"}
              onClick={() => handleToggle("people")}
              onMouseEnter={() => setHoveredId("people")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("people")}
              onBlur={() => setHoveredId(null)}
              className={cn(
                "flex h-full w-full flex-col items-start justify-end rounded-full border border-[#0AB5FF]/30 bg-[#0AB5FF]/15 pb-8 pl-6 sm:pb-9 sm:pl-7 text-left backdrop-blur-[2px] cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#0066FF]",
                displayId === "people" &&
                  "border-[#0AB5FF]/70 bg-[#0AB5FF]/24 shadow-[0_14px_34px_-12px_rgba(10,181,255,0.38)]",
                circleStateClass("people")
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0AB5FF] shadow-xs">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-2 text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                People
              </span>
            </button>
          </div>
        </div>

        {/* Bottom-right circle: Organisational effectiveness */}
        <div
          className="venn-enter absolute bottom-4 right-2 h-[56%] w-[56%]"
          style={{ animationDelay: "400ms" }}
        >
          <div className="venn-float-c h-full w-full">
            <button
              type="button"
              aria-pressed={activeId === "org"}
              onClick={() => handleToggle("org")}
              onMouseEnter={() => setHoveredId("org")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("org")}
              onBlur={() => setHoveredId(null)}
              className={cn(
                "flex h-full w-full flex-col items-end justify-end rounded-full border border-[#38E1FF]/45 bg-[#38E1FF]/20 pb-7 pr-5 sm:pb-8 sm:pr-6 text-right backdrop-blur-[2px] cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#0066FF]",
                displayId === "org" &&
                  "border-[#0AB5FF]/70 bg-[#38E1FF]/32 shadow-[0_14px_34px_-12px_rgba(56,225,255,0.45)]",
                circleStateClass("org")
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0066FF] shadow-xs">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-2 max-w-[120px] text-xs font-semibold leading-tight text-[#0B1220] sm:text-sm">
                Organisational effectiveness
              </span>
            </button>
          </div>
        </div>

        {/* Center Badge: Your HRBP (soft ring ripple every 3s) */}
        <div
          className="venn-enter pointer-events-none absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          style={{ animationDelay: "520ms" }}
        >
          <span
            aria-hidden="true"
            className="hrbp-pulse-ring absolute inset-0 rounded-full border-2 border-[#0AB5FF]/50"
          />
          <div
            aria-live="polite"
            className="relative flex h-28 w-28 sm:h-[126px] sm:w-[126px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#0066FF] to-[#0AB5FF] px-2 text-center text-white shadow-[0_14px_34px_-8px_rgba(0,102,255,0.48)] ring-4 ring-white transition-all duration-300"
          >
            {activeNode ? (
              <>
                <span className="text-[11px] font-bold leading-tight text-[#38E1FF]">
                  {activeNode.shortLabel}
                </span>
                <span className="mt-1 text-[10px] font-medium leading-tight text-white/95">
                  {activeNode.detail}
                </span>
              </>
            ) : (
              <>
                <Users
                  className="h-5 w-5 text-[#38E1FF] mb-1"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-tight sm:text-sm">
                  Your HRBP
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Subtle interaction hint for desktop & mobile */}
      <p className="mt-1 text-center text-[11px] text-slate-500">
        Hover or tap a circle to explore each pillar
      </p>
    </div>
  );
}
