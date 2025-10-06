"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CaseStudy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const redGlowRef = useRef<HTMLDivElement>(null);
  const yellowGlowRef = useRef<HTMLDivElement>(null);

  // Refs for animated elements
  const frontImagesRef = useRef<HTMLDivElement>(null);
  const backImagesRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      sectionRef.current &&
      redGlowRef.current &&
      yellowGlowRef.current &&
      frontImagesRef.current &&
      backImagesRef.current &&
      cardRef.current
    ) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      // Glow Effects
      tl.fromTo(
        redGlowRef.current,
        { scale: 0.3, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }
      ).fromTo(
        yellowGlowRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" },
        "-=1"
      );

      // Foreground images animation
      tl.fromTo(
        frontImagesRef.current.children,
        { y: 200, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", stagger: 0.2 },
        "-=0.5"
      );

      // Background images animation
      tl.fromTo(
        backImagesRef.current.children,
        { y: 200, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", stagger: 0.2 },
        "-=1.2"
      );

      // Card box animation
      tl.fromTo(
        cardRef.current,
        { y: 200, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" },
        "<"
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[800px] flex flex-col items-center justify-start text-center pt-20 overflow-hidden mt-[100px]"
    >
      <h2 className="text-4xl sm:text-5xl font-bold mb-4">Case Studies</h2>
      <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
        Show before/after ad results, brand transformations, <br /> or client
        testimonials. Example layout:
      </p>

      {/* Red Glow Effect */}
      <div
        ref={redGlowRef}
        className="absolute left-3.5/12 -top-[400px] w-[500px] h-[500px] bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[100px] rounded-full pointer-events-none"
      />

      {/* Yellow Glow Effect */}
      <div
        ref={yellowGlowRef}
        className="absolute left-4/12 -top-[260px] w-[270px] h-[270px] bg-gradient-to-tr from-white/50 via-white/70 to-transparent blur-[80px] rounded-full pointer-events-none"
      />

      {/* Foreground Images */}
      <div
        ref={frontImagesRef}
        className="absolute -bottom-10 md:-bottom-5 z-20 h-[40vh] w-full md:h-[400px]"
      >
        <div className="absolute -left-[15vw] h-full w-[70vw] md:-left-15 md:w-[60%]">
          <Image
            src="/CaseStudy/Mountains.png"
            alt="Front Image 1"
            fill
            className="object-contain"
            sizes="(min-width: 768px) 60vw, 70vw"
          />
        </div>
        <div className="absolute -right-[15vw] h-full w-[70vw] md:-right-10 md:w-[60%]">
          <Image
            src="/CaseStudy/Mountains.png"
            alt="Front Image 2"
            fill
            className="object-contain"
            sizes="(min-width: 768px) 60vw, 70vw"
          />
        </div>
      </div>

      {/* Background Images */}
      <div
        ref={backImagesRef}
        className="absolute bottom-5 sm:bottom-10 md-bottom-15 lg-bottom-20 z-10 h-[40vh] w-full opacity-40 md:h-[400px]"
      >
        <div className="absolute -left-[10vw] h-full w-[70vw] md:-left-16 md:w-[60%]">
          <Image
            src="/CaseStudy/Clouds.png"
            alt="Back Image 1"
            fill
            className="object-contain -scale-x-100"
            sizes="(min-width: 768px) 60vw, 70vw"
          />
        </div>
        <div className="absolute -right-[10vw] h-full w-[70vw] md:-right-20 md:w-[60%]">
          <Image
            src="/CaseStudy/Clouds.png"
            alt="Back Image 2"
            fill
            className="object-contain -scale-x-100"
            sizes="(min-width: 768px) 60vw, 70vw"
          />
        </div>
      </div>

      {/* Card Box */}
      <div
        ref={cardRef}
        className="absolute bottom-10 left-1/2 z-10 flex h-[clamp(360px,42vw,550px)] w-[clamp(150px,18vw,230px)] -translate-x-1/2 flex-col items-center justify-around overflow-hidden bg-[#1F1615] px-[clamp(12px,2vw,20px)] py-[clamp(20px,3vw,32px)] [mask-image:linear-gradient(to_bottom,transparent,black_20%)]"
      >
        <p className="text-[clamp(10px,1.2vw,16px)]">$50k → $1.2M</p>
        <p className="text-[clamp(10px,1.2vw,16px)]">Scaled an eCom brand</p>
        <p className="text-[clamp(10px,1.2vw,16px)]">10M+ views</p>
        <p className="text-[clamp(10px,1.2vw,16px)]">Built viral content</p>
        <p className="text-[clamp(10px,1.2vw,16px)]">37%</p>
        <p className="text-[clamp(10px,1.2vw,16px)]">
          Dropped CPA for a D2C fashion brand.
        </p>

        {/* Glow Effect */}
        <div className="pointer-events-none absolute -right-20 bottom-10 h-[clamp(80px,12vw,160px)] w-[clamp(250px,50vw,500px)] rounded-full bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[clamp(50px,10vw,100px)]" />
      </div>

    </section>
  );
};

export default CaseStudy;
