"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Minimal white SaaS-style GSAP brand preloader:
 * Stage 1: Clean white canvas + subtle central glow
 * Stage 2: Centered original logo scales, fades, and rotates cleanly to 0 deg
 * Stage 3: Logo glides left as BHARAT / CFD SOLUTIONS unmasks left-to-right beside it
 * Stage 4: Aligned brand lockup holds briefly, then dissolves smoothly to reveal the site
 */
export default function SiteLoader() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(() => pathname !== "/");
  const overlayRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
  const brandTopRef = useRef<HTMLSpanElement>(null);
  const brandSubRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined" || dismissed) return;

    if (
      pathname !== "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDismissed(true);
      return;
    }

    const overlay = overlayRef.current;
    const glow = glowRef.current;
    const lockup = lockupRef.current;
    const logoWrap = logoWrapRef.current;
    const textWrap = textWrapRef.current;
    const brandTop = brandTopRef.current;
    const brandSub = brandSubRef.current;

    if (
      !overlay ||
      !glow ||
      !lockup ||
      !logoWrap ||
      !textWrap ||
      !brandTop ||
      !brandSub
    ) {
      return;
    }

    // Failsafe in case browser tab throttling pauses rAF timers.
    const failsafe = window.setTimeout(() => {
      setDismissed(true);
    }, 3400);

    const ctx = gsap.context(() => {
      // Measure text block + flex gap (14px) so Stage 2 logo starts dead-center.
      const textWidth = textWrap.offsetWidth;
      const centerShift = textWidth > 0 ? (textWidth + 14) / 2 : 0;

      gsap.set(glow, { opacity: 0, scale: 0.85 });
      gsap.set(logoWrap, {
        x: centerShift,
        scale: 0.72,
        rotation: -360,
        opacity: 0,
        transformOrigin: "50% 50%",
      });
      gsap.set(textWrap, {
        clipPath: "inset(0 100% 0 0)",
        opacity: 0,
      });
      gsap.set([brandTop, brandSub], { x: -10, opacity: 0 });

      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
        onComplete: () => {
          window.clearTimeout(failsafe);
          setDismissed(true);
        },
      });

      // Stage 1: Subtle central glow on clean white background
      tl.to(glow, {
        opacity: 1,
        scale: 1,
        duration: 0.42,
        ease: "power2.out",
      });

      // Stage 2: Centered multicolored logo scale-in + controlled 360->0 rotation
      tl.to(
        logoWrap,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.78,
          ease: "power3.out",
        },
        0.08
      );

      // Stage 3 & 4: Glide logo to lockup position while unmasking company name left-to-right
      tl.to(
        logoWrap,
        {
          x: 0,
          duration: 0.56,
          ease: "power3.inOut",
        },
        0.74
      )
        .to(
          textWrap,
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.56,
            ease: "power3.inOut",
          },
          0.76
        )
        .to(
          brandTop,
          {
            x: 0,
            opacity: 1,
            duration: 0.44,
            ease: "power2.out",
          },
          0.8
        )
        .to(
          brandSub,
          {
            x: 0,
            opacity: 1,
            duration: 0.44,
            ease: "power2.out",
          },
          0.88
        );

      // Brief poised hold on complete brand lockup, then smooth fade reveal
      tl.to(
        lockup,
        {
          y: -8,
          scale: 1.015,
          opacity: 0,
          duration: 0.36,
          ease: "power2.in",
        },
        "+=0.32"
      ).to(
        overlay,
        {
          opacity: 0,
          duration: 0.42,
          ease: "power2.inOut",
          onStart: () => {
            overlay.style.pointerEvents = "none";
          },
        },
        "-=0.22"
      );
    }, overlayRef);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [dismissed, pathname]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden overscroll-none bg-white select-none"
    >
      {/* Subtle central ivory/copper ambient glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(182,106,66,0.085)_0%,rgba(245,244,240,0.75)_42%,rgba(255,255,255,0)_72%)] opacity-0 sm:h-96 sm:w-96"
      />

      {/* Centered Brand Lockup */}
      <div
        ref={lockupRef}
        className="relative z-10 flex items-center justify-center gap-3.5 px-6 will-change-transform"
      >
        <div
          ref={logoWrapRef}
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center opacity-0 will-change-transform sm:h-14 sm:w-14"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={56}
            height={56}
            priority
            className="h-full w-full object-contain"
          />
        </div>

        <div
          ref={textWrapRef}
          className="flex flex-col leading-none opacity-0 will-change-[clip-path,opacity]"
        >
          <span
            ref={brandTopRef}
            className="font-sans text-[19px] font-extrabold tracking-[0.16em] text-[#172B3A] sm:text-[22px]"
          >
            BHARAT
          </span>
          <span
            ref={brandSubRef}
            className="mt-1.5 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#475A66] uppercase sm:text-[12px]"
          >
            CFD Solutions
          </span>
        </div>
      </div>
    </div>
  );
}
