"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LightEffect = () => {
  const lightRef = useRef(null);

  useEffect(() => {
    if (!lightRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(lightRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: "#about", // your About section ID
          start: "top center", // fade starts when About enters mid-screen
          end: "top top", // completely gone when About hits top
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={lightRef}>
      {/* Left Light */}
      <div className="fixed top-0 left-0 h-full w-60 pointer-events-none z-50 bg-gradient-to-r from-[#D12020]/50 via-transparent to-transparent blur-[100px] animate-floatY"></div>

      {/* Right Light */}
      <div className="fixed top-0 right-0 h-full w-60 pointer-events-none z-50 bg-gradient-to-l from-[#D12020]/50 via-transparent to-transparent blur-[100px] animate-floatY"></div>
    </div>
  );
};

export default LightEffect;
