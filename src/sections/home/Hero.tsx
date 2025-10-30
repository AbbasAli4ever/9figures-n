"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Button from "@/src/components/button/Button";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { y: -400, opacity: 0 }, // start above & invisible
      { y: 0, opacity: 1, duration: 6, ease: "power3.out" } // smooth slide down
    );
  }, []);

  return (
    <section
      ref={heroRef}
      className="flex items-center justify-center min-h-[50vh] sm:min-h-[60vh] lg:min-h-[80vh] bg-transparent text-center px-4 mb-12"
    >
      <div className="max-w-6xl ">
        {/* Heading */}
        <h1 className="flex flex-col text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 leading-tight">
          <span>We Don’t Just Market.</span>
          <span className="mt-2">
            <span>We Make Brands </span>
            <span className="bg-gradient-to-r from-[#D12020] to-[#791010] bg-clip-text text-transparent">
              Unstoppable
            </span>
          </span>
        </h1>

        {/* Paragraph */}
        <p className="flex flex-col  text-base sm:text-lg md:text-xl text-white/60 mb-6 px-2 sm:px-6">
          <span>From zero to nine figures — we craft digital strategies and</span>
         <span>creative campaigns that don’t just look good, they sell.</span>
        </p>

        {/* Button */}
        <div className="flex justify-center">
          <Button
            width="236px"
            text="GET A FREE STRATEGY CALL"
            textSize="text-xs sm:text-sm md:text-base"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
