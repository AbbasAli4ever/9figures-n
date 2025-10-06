"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import rocketGif from "@/public/home/rocket/Rocket.gif";
import burstImg from "@/public/home/rocket/Burst.svg";
import SmokeImg from "@/public/home/rocket/Smoke.png";
import { gsap } from "gsap";

const Rocket = () => {
  const rocketRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.fromTo(
      rocketRef.current,
      { y: 200, opacity: 0 },
      { y: 0, opacity: 1, duration: 5, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      className="
        mt-[60px]     /* mobile: push it down */
        sm:mt-[40px]  /* small devices */
        md:mt-[20px]  /* medium devices */
        lg:mt-[-60px] /* large screens: pull closer */
        flex flex-col justify-center items-center relative
      "
      ref={rocketRef}
    >
      {/* Burst behind */}
      <Image
        src={burstImg}
        alt="Burst"
        className="
          absolute 
          top-[22vw] sm:top-[14vw] lg:top-[90px] 
          z-0 
          w-[45vw] sm:w-[32vw] lg:w-[250px] 
          h-auto
          object-contain
        "
      />

      {/* Rocket in front */}
      <Image
        src={rocketGif}
        alt="Rocket"
        className="
          relative 
          z-10 
          w-[75vw] sm:w-[55vw] lg:w-[400px] 
          h-auto 
          object-contain
        "
        priority
        unoptimized
      />

      {/* Cloud full width */}
      <Image
        src={SmokeImg}
        alt="Cloud"
        className="
          relative 
          top-6 sm:top-10 lg:top-12 
          z-0 
          w-full 
          h-auto 
          object-cover
        "
        priority
      />
    </div>
  );
};

export default Rocket;
