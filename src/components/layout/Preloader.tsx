"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
      },
    });

    // Initial state
    gsap.set(logoRef.current, { opacity: 0, y: 20, scale: 0.9 });
    gsap.set(progressRef.current, { scaleX: 0 });

    tl.to(progressRef.current, {
      scaleX: 1,
      duration: 1.5,
      ease: "power2.inOut",
    })
      .to(logoRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
        delay: 0.5,
      });

    return () => {
      tl.kill();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-primary text-white"
    >
      <div className="relative flex flex-col items-center gap-8">
        <div ref={logoRef} className="flex flex-col items-center gap-4">
          <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-white p-2">
             <Image src="/logo.png" alt="Aura Logo" fill className="object-contain" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">AURA TRAVEL</h1>
          <p className="text-brand-muted text-sm font-medium tracking-[0.2em] uppercase">Enterprise B2B</p>
        </div>
        
        <div className="h-[2px] w-48 bg-white/10 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full bg-brand-accent origin-left"
          />
        </div>
      </div>
    </div>
  );
}
