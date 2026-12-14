"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const streamlines = [
  {
    id: "stream-blue-top",
    d: "M 16,126 C 185,126 245,38 460,38 C 675,38 735,118 904,114",
    color: "#2563EB",
    strokeWidth: 1.8,
    dash: "12 10",
    duration: 4.4,
    particleColor: "#2563EB",
    particleDuration: 5.2,
  },
  {
    id: "stream-purple-top",
    d: "M 16,148 C 205,148 262,68 460,68 C 658,68 725,138 904,136",
    color: "#7C3AED",
    strokeWidth: 1.6,
    dash: "18 12",
    duration: 5.1,
    particleColor: "#7C3AED",
    particleDuration: 6.1,
  },
  {
    id: "stream-red-upper",
    d: "M 16,166 C 190,166 252,100 460,96 C 668,92 738,154 904,152",
    color: "#DC2626",
    strokeWidth: 2,
    dash: "14 9",
    duration: 3.9,
    particleColor: "#DC2626",
    particleDuration: 4.5,
  },
  {
    id: "stream-yellow-lower",
    d: "M 16,182 C 190,182 252,248 460,244 C 668,240 738,188 904,188",
    color: "#EAB308",
    strokeWidth: 2,
    dash: "14 9",
    duration: 4.2,
    particleColor: "#EAB308",
    particleDuration: 4.8,
  },
  {
    id: "stream-red-lower",
    d: "M 16,202 C 205,202 264,276 460,276 C 656,276 724,208 904,210",
    color: "#DC2626",
    strokeWidth: 1.5,
    dash: "16 12",
    duration: 4.8,
    particleColor: "#DC2626",
    particleDuration: 5.7,
  },
  {
    id: "stream-blue-bottom",
    d: "M 16,224 C 215,224 275,304 460,304 C 645,304 725,228 904,226",
    color: "#0284C7",
    strokeWidth: 1.75,
    dash: "12 10",
    duration: 5.4,
    particleColor: "#2563EB",
    particleDuration: 6.3,
  },
];

/**
 * Interactive CFD-inspired 404 engineering visualization powered by a coordinated GSAP timeline.
 */
export default function NotFoundExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const flowLayerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(MotionPathPlugin);

    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

      // Animation 1: Engineering grid & fluid canvas entrance
      tl.from(".cfd-404-grid", {
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
      })
        .from(
          ".cfd-404-smoke",
          {
            opacity: 0,
            scale: 0.92,
            duration: 0.75,
            ease: "power2.out",
          },
          0.1
        )
        .from(
          ".cfd-404-streamline",
          {
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.18
        );

      // Animation 2: Staggered 404 dimensional typography entrance
      tl.from(
        ".cfd-404-digit",
        {
          y: 28,
          scale: 0.82,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.22
      ).from(
        ".cfd-404-iso",
        {
          opacity: 0,
          scale: 0.88,
          y: 12,
          duration: 0.6,
          ease: "power2.out",
        },
        0.38
      );

      // Animation 4: Minimal floating technical callout tags
      tl.from(
        ".cfd-404-tag",
        {
          y: 12,
          opacity: 0,
          scale: 0.94,
          duration: 0.5,
          stagger: 0.09,
          ease: "power2.out",
        },
        0.55
      );

      // Animation 5 & 6: Heading, description, and dual CTA reveal
      tl.from(
        ".cfd-404-copy",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.68
      ).from(
        ".cfd-404-actions",
        {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
        },
        0.92
      );

      // Animation 3 (Continuous): Flowing dashed streamlines + path-bound tracer particles
      streamlines.forEach((line, idx) => {
        const pathEl = root.querySelector<SVGPathElement>(`#${line.id}`);
        const particleEl = root.querySelector<SVGCircleElement>(
          `#${line.id}-particle`
        );

        if (pathEl) {
          gsap.to(pathEl, {
            strokeDashoffset: -120,
            duration: line.duration,
            repeat: -1,
            ease: "none",
          });

          if (particleEl) {
            gsap.to(particleEl, {
              duration: line.particleDuration,
              repeat: -1,
              ease: "none",
              delay: idx * 0.45,
              motionPath: {
                path: pathEl,
                align: pathEl,
                alignOrigin: [0.5, 0.5],
              },
            });
          }
        }
      });

      // Subtle continuous buoyancy drift on background fluid glow & floating badges
      gsap.to(".cfd-404-smoke", {
        y: -10,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".cfd-404-tag", {
        y: (i) => (i % 2 === 0 ? -5 : 5),
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: "sine.inOut",
        delay: 1.1,
      });

      gsap.to(".cfd-404-iso-rotor", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 18,
        repeat: -1,
        ease: "none",
      });
    }, rootRef);

    // Subtle interactive pointer reaction on the airflow layer
    const flowLayer = flowLayerRef.current;
    let moveX: gsap.QuickToFunc | null = null;
    let moveY: gsap.QuickToFunc | null = null;

    if (flowLayer) {
      moveX = gsap.quickTo(flowLayer, "x", { duration: 0.7, ease: "power2.out" });
      moveY = gsap.quickTo(flowLayer, "y", { duration: 0.7, ease: "power2.out" });
    }

    const handlePointerMove = (e: MouseEvent) => {
      if (!moveX || !moveY || !root) return;
      const rect = root.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      moveX(nx * 14);
      moveY(ny * 10);
    };

    root.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => {
      root.removeEventListener("mousemove", handlePointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="not-found-heading"
      className="relative overflow-hidden border-b border-[#172B3A]/10 bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Delicate Engineering Drafting Grid */}
      <div
        aria-hidden="true"
        className="cfd-404-grid pointer-events-none absolute inset-0 opacity-65 [background-image:linear-gradient(to_right,rgba(23,43,58,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,43,58,0.045)_1px,transparent_1px)] [background-size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="cfd-404-grid pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_42%,rgba(245,244,240,0.92)_100%)]"
      />

      {/* Subtle Smoke-Like Fluid Ambient Ribbons */}
      <div
        aria-hidden="true"
        className="cfd-404-smoke pointer-events-none absolute left-1/2 top-24 h-64 w-[820px] max-w-[95vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_24%_45%,rgba(37,99,235,0.08),transparent_52%),radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.07),transparent_50%),radial-gradient(circle_at_72%_42%,rgba(220,38,38,0.07),transparent_52%),radial-gradient(circle_at_60%_65%,rgba(234,179,8,0.08),transparent_52%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Simulation Viewport Header Bar */}
        <div className="cfd-404-grid mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-2 border-b border-[#172B3A]/10 pb-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#475A66] uppercase">
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]"
              aria-hidden="true"
            />
            Domain Boundary Check · HTTP 404
          </span>
          <span>Mesh Coords: X 0.00 / Y 0.00 / Z 0.00</span>
        </div>

        {/* Center CFD Bluff-Body 404 Visualization Stage */}
        <div className="relative mx-auto flex min-h-[260px] max-w-4xl items-center justify-center py-6 sm:min-h-[330px] sm:py-10">
          {/* Flowing Colorful CFD Streamlines + Tracer Particles */}
          <div
            ref={flowLayerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
          >
            <svg
              viewBox="0 0 920 340"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              {/* Faint Reference Centerline */}
              <line
                x1="20"
                y1="170"
                x2="900"
                y2="170"
                stroke="#172B3A"
                strokeOpacity="0.08"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Streamlines & Flowing Tracer Particles */}
              {streamlines.map((line) => (
                <g key={line.id} className="cfd-404-streamline">
                  {/* Soft ambient smoke trail */}
                  <path
                    d={line.d}
                    stroke={line.color}
                    strokeOpacity="0.14"
                    strokeWidth={line.strokeWidth * 4.5}
                    strokeLinecap="round"
                  />
                  {/* Crisp animated dashed streamline */}
                  <path
                    id={line.id}
                    d={line.d}
                    stroke={line.color}
                    strokeOpacity="0.72"
                    strokeWidth={line.strokeWidth}
                    strokeDasharray={line.dash}
                    strokeLinecap="round"
                  />
                  {/* Animated fluid particle moving along path */}
                  <circle
                    id={`${line.id}-particle`}
                    r="3.2"
                    fill={line.particleColor}
                    opacity="0.92"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Miniature 3D Isometric CFD Domain Inset (Top Right) */}
          <div
            aria-hidden="true"
            className="cfd-404-iso pointer-events-none absolute right-2 top-2 hidden border border-[#172B3A]/12 bg-white/88 p-2.5 shadow-[0_10px_28px_rgba(23,43,58,0.06)] backdrop-blur-xs sm:block"
          >
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 56 56" className="h-11 w-11" fill="none">
                {/* Isometric wireframe domain cube */}
                <polygon
                  points="28,6 48,17 28,28 8,17"
                  stroke="#2563EB"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  fill="rgba(37,99,235,0.05)"
                />
                <polygon
                  points="8,17 28,28 28,50 8,39"
                  stroke="#172B3A"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <polygon
                  points="48,17 28,28 28,50 48,39"
                  stroke="#7C3AED"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Rotating inner impeller ring */}
                <g className="cfd-404-iso-rotor">
                  <circle
                    cx="28"
                    cy="28"
                    r="8"
                    stroke="#DC2626"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="28"
                    y1="20"
                    x2="28"
                    y2="36"
                    stroke="#EAB308"
                    strokeWidth="1.2"
                  />
                </g>
              </svg>
              <div className="pr-1 font-mono text-[9px] leading-tight tracking-[0.1em] text-[#475A66] uppercase">
                <p className="font-bold text-[#172B3A]">3D Control Vol.</p>
                <p className="mt-0.5 text-[#7C3AED]">ΔP Wake Active</p>
              </div>
            </div>
          </div>

          {/* Floating Engineering Callout Badges */}
          <div
            aria-hidden="true"
            className="cfd-404-tag pointer-events-none absolute left-2 top-3 hidden items-center gap-2 border border-[#DC2626]/25 bg-white/92 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#B91C1C] uppercase shadow-[0_8px_22px_rgba(23,43,58,0.06)] backdrop-blur-xs sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            Flow Disrupted
          </div>

          <div
            aria-hidden="true"
            className="cfd-404-tag pointer-events-none absolute bottom-3 left-4 hidden items-center gap-2 border border-[#2563EB]/25 bg-white/92 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#1D4ED8] uppercase shadow-[0_8px_22px_rgba(23,43,58,0.06)] backdrop-blur-xs sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            Page Not Found
          </div>

          <div
            aria-hidden="true"
            className="cfd-404-tag pointer-events-none absolute bottom-3 right-2 hidden items-center gap-2 border border-[#7C3AED]/25 bg-white/92 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#6D28D9] uppercase shadow-[0_8px_22px_rgba(23,43,58,0.06)] backdrop-blur-xs sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
            Simulation Status: 404
          </div>

          {/* Focal Dimensional 404 Typography */}
          <div
            aria-hidden="true"
            className="relative z-10 flex items-center justify-center gap-2 select-none sm:gap-4"
          >
            {[
              { char: "4", accent: "#2563EB" },
              { char: "0", accent: "#DC2626" },
              { char: "4", accent: "#7C3AED" },
            ].map((item, idx) => (
              <div
                key={`${item.char}-${idx}`}
                className="cfd-404-digit relative px-1"
              >
                {/* Offset Architectural Wireframe Depth Shadow */}
                <span
                  className="pointer-events-none absolute left-2 top-2 font-display text-[6.25rem] font-extrabold leading-none tracking-[-0.05em] text-transparent sm:left-2.5 sm:top-2.5 sm:text-[9.5rem] lg:text-[11.25rem]"
                  style={{
                    WebkitTextStroke: `1.25px ${item.accent}44`,
                  }}
                >
                  {item.char}
                </span>

                {/* Primary Sculpted Navy Face */}
                <span className="relative block font-display text-[6.25rem] font-extrabold leading-none tracking-[-0.05em] text-[#172B3A] [text-shadow:0_14px_34px_rgba(23,43,58,0.12)] sm:text-[9.5rem] lg:text-[11.25rem]">
                  {item.char}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Compact Status Pills */}
        <div
          aria-hidden="true"
          className="cfd-404-tag mt-2 flex flex-wrap items-center justify-center gap-2 sm:hidden"
        >
          <span className="border border-[#DC2626]/25 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#B91C1C] uppercase">
            Flow Disrupted
          </span>
          <span className="border border-[#7C3AED]/25 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#6D28D9] uppercase">
            Simulation Status: 404
          </span>
        </div>

        {/* Editorial Copy & Recovery Actions */}
        <div className="mx-auto mt-6 max-w-xl text-center sm:mt-8">
          <p className="cfd-404-copy inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Boundary Outflow Detected
          </p>

          <h1
            id="not-found-heading"
            className="cfd-404-copy mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
          >
            Oops! We&apos;ve lost this page.
          </h1>

          <p className="cfd-404-copy mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#475A66]">
            Looks like this page has drifted outside our simulation domain.
            Let&apos;s get you back on the right track.
          </p>

          <div className="cfd-404-actions mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className={buttonClasses({
                variant: "copper",
                size: "lg",
                className: "group shadow-[0_10px_24px_rgba(162,88,50,0.18)]",
              })}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              Back to Homepage
            </Link>

            <Link
              href="/services"
              className={buttonClasses({
                variant: "outline-dark",
                size: "lg",
                className: "group bg-white",
              })}
            >
              Explore Our Services
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
