"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowGif from "@/public/about/arrow/Arrow.gif";

gsap.registerPlugin(ScrollTrigger);

type AboutCardProps = {
  title: string;
  line1: string;
  line2: string;
};

const AboutCard = ({ title, line1, line2 }: AboutCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { y: 100, scale: 0.8, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center -mt-8 sm:-mt-14 md:-mt-20 lg:-mt-28"
    >
      {/* Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 md:mb-6 text-center">
        {title}
      </h2>

      {/* GIF Positioned Above / Outside Card */}
      <div className="absolute -bottom-6 sm:-bottom-10 md:-bottom-15 lg:-bottom-25 right-0 md:right-8 lg:right-15  z-10">
        <Image
          src={ArrowGif}
          alt="Animated GIF"
          width={120}
          height={120}
          unoptimized
          className="drop-shadow-lg w-16 sm:w-20 md:w-24 lg:w-60 h-auto"
        />
      </div>

      {/* Card */}
      <div
  className="relative w-[92%] sm:w-[88%] md:w-[82%] lg:w-[75%] h-auto lg:h-[450px] bg-[#1F1615] p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl text-center flex flex-col items-center justify-center overflow-hidden z-0"
  style={{ boxShadow: "inset 0 0 4px gray" }}
>
        <p className="text-sm sm:text-base md:text-xl lg:text-2xl font-medium text-gray-200 leading-relaxed mb-2 sm:mb-4 md:mb-5 lg:mb-6">
          {line1}
        </p>
        <p className="text-sm sm:text-base md:text-xl lg:text-2xl font-medium text-gray-200 leading-relaxed">
          {line2}
        </p>

        {/* Glow / Light Effect */}
        <div className="absolute -bottom-8 sm:-bottom-12 md:-bottom-16 right-4 sm:right-6 md:right-10 w-24 sm:w-32 md:w-40 lg:w-56 h-20 sm:h-28 md:h-36 lg:h-48 bg-gradient-to-tr from-[#D12020]/40 via-[#D12020]/60 to-transparent blur-[80px] sm:blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />
      </div>
    </div>
  );
};

export default AboutCard;
