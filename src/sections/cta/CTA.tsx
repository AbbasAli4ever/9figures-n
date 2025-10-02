"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Button from "@/src/components/button/Button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTA: React.FC = () => {
  const rocketRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        x: -200,
        y: -200,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      gsap.from(rocketRef.current, {
        x: 200,
        y: 200,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      gsap.from(smokeRef.current, {
        x: 300,
        y: 200,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full items-center justify-center overflow-hidden px-6 sm:px-10 lg:px-16 h-[120vh] lg:h-[800px]"
    >
      {/* Left Content */}
      <div
        ref={contentRef}
        className="absolute top-8 left-6 sm:left-10 max-w-[90%] sm:max-w-[600px] z-20"
      >
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          <span className="font-light block">Ready to Scale?</span>
          Let’s Make It Happen.
        </h2>

        <p className="text-sm sm:text-lg md:text-xl text-gray-600 mb-6 leading-relaxed">
          Book a call with our team and see how 9 Figures <br /> can grow your
          brand today.
        </p>

        <Button
          width="clamp(160px, 40vw, 236px)"
          text="GET A FREE STRATEGY CALL"
          textSize="text-xs sm:text-sm md:text-base"
        />
      </div>

      {/* Rocket Group */}
      <div
        ref={rocketRef}
        className="absolute top-60 sm:top-50 md:top-45 lg:top-30 right-[5%] sm:right-[10%] md:right-[20%] lg:right-[30%] flex flex-col items-center -rotate-35"
      >
        {/* Glow */}
        <div className="absolute right-10 -bottom-6 w-[40vw] sm:w-[300px] h-[60px] bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[50px] rounded-full pointer-events-none z-0" />

        {/* Burst */}
        <Image
          src="/home/rocket/Burst.svg"
          alt="Burst"
          width={320}
          height={320}
          className="absolute top-[25vw] sm:top-[15vw] lg:top-[90px] w-[50vw] sm:w-[30vw] lg:w-[320px] h-auto object-contain z-0"
        />

        {/* Rocket */}
        <Image
          src="/home/rocket/Rocket.gif"
          alt="Rocket"
          width={500}
          height={500}
          className="relative z-10 w-[60vw] sm:w-[40vw] lg:w-[500px] h-auto object-contain"
          priority
          unoptimized
        />
      </div>

      {/* Smoke Image */}
      <div ref={smokeRef} className="absolute bottom-0 right-0 w-full">
        <Image
          src="/cta/smoke.png"
          alt="CTA Illustration"
          width={650}
          height={650}
          className="object-contain w-full h-auto"
        />
      </div>
    </section>
  );
};

export default CTA;
