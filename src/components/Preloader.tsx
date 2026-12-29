"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("bethel_loaded") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage errors in restricted browsers
    }

    document.body.style.overflow = "hidden";
    const counter = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        try {
          sessionStorage.setItem("bethel_loaded", "1");
        } catch {
          // Ignore storage errors
        }
        setVisible(false);
      },
    });

    tl.fromTo(
      logoRef.current,
      { y: 18, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", clearProps: "opacity,transform" }
    )
      .to(
        counter,
        {
          value: 100,
          duration: 1.25,
          ease: "power2.inOut",
          onUpdate: () => setPercent(Math.round(counter.value)),
        },
        "-=0.25"
      )
      .to(
        barRef.current,
        {
          scaleX: 1,
          duration: 1.25,
          ease: "power2.inOut",
        },
        "<"
      )
      .to(logoRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
      })
      .to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "expo.inOut",
        },
        "-=0.15"
      );

    return () => {
      document.body.style.overflow = "";
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#FAF8F4] flex flex-col items-center justify-center px-6"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(184,139,63,.11) 0%, rgba(250,248,244,0) 58%)",
        }}
      />

      <div
        ref={logoRef}
        className="relative flex flex-col items-center text-center"
      >
        <div className="rounded-full bg-white border border-[#E4DDD0] px-6 py-3 shadow-lg mb-6">
          <img
            src="/images/logo.jpg"
            alt="Bethel Lanka Tours"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </div>

        <p className="text-[11px] uppercase tracking-[0.3em] text-gold font-medium mb-3">
          Kandy &middot; Sri Lanka
        </p>

        <p className="font-serif text-5xl sm:text-6xl font-medium text-ivory tabular-nums leading-none">
          {String(percent).padStart(2, "0")}
          <span className="text-gold text-3xl sm:text-4xl">%</span>
        </p>
      </div>

      {/* Bottom Progress Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E4DDD0]">
        <div
          ref={barRef}
          className="h-full w-full bg-gradient-to-r from-[#B88B3F] via-[#10332C] to-[#B88B3F] origin-left scale-x-0"
        />
      </div>
    </div>
  );
}
