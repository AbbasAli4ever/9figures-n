"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";

interface ToggleCardProps {
  title: string;
  active?: boolean;
  onClick?: () => void;
}

const ToggleCard: React.FC<ToggleCardProps> = ({ title, active, onClick }) => {
  const arrowRef = useRef<HTMLDivElement>(null);
  const duplicateRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    if (!arrowRef.current || !duplicateRef.current) return;

    gsap.set(duplicateRef.current, { opacity: 0, x: -20, y: 20 });
    const tl = gsap.timeline();

    tl.to(arrowRef.current, {
      x: 20,
      y: -20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });

    tl.to(
      duplicateRef.current,
      { x: 0, y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      "-=0.15"
    );
  };

  const handleLeave = () => {
    if (!arrowRef.current || !duplicateRef.current) return;

    const tl = gsap.timeline();

    tl.to(duplicateRef.current, {
      x: -20,
      y: 20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });

    tl.to(
      arrowRef.current,
      { x: 0, y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      "-=0.15"
    );
  };

  return (
    <button
      onClick={onClick}
      className={`relative 
        w-[280px] h-[80px]           /* base (mobile) */
        sm:w-[320px] sm:h-[95px]     /* tablet */
        lg:w-[300px] lg:h-[85px]     /* laptop: smaller so it aligns with main card */
        xl:w-[360px] xl:h-[110px]    /* desktop */
        rounded-2xl 
        flex px-4 sm:px-6 py-4 
        justify-between items-center 
        transition-all overflow-hidden
        ${
          active
            ? "bg-white/20 border border-white-500"
            : "bg-[#1F1615] border border-transparent hover:bg-white/20"
        }
      `}
      style={{ boxShadow: "inset 0 0 5px gray" }}
    >
      {/* Title */}
      <h3 className="text-xs sm:text-base lg:text-sm xl:text-lg font-bold text-white">
        {title}
      </h3>

      {/* Arrow Icon Container */}
      <div
        className="relative 
          w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] lg:w-[36px] lg:h-[36px] xl:w-[44px] xl:h-[44px]
          bg-[#1F1615] rounded-2xl
          hidden md:flex justify-center items-center cursor-pointer overflow-hidden
        "
        style={{ boxShadow: "inset 0 0 5px gray" }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {/* First Arrow */}
        <div ref={arrowRef} className="absolute">
          <Image
            src="/process/RedArrowIcon.png"
            alt="Arrow Icon"
            width={28}
            height={28}
            className="object-contain -rotate-135 sm:w-[32px] sm:h-[32px] lg:w-[28px] lg:h-[28px] xl:w-[36px] xl:h-[36px]"
          />
        </div>

        {/* Replacement Arrow */}
        <div ref={duplicateRef} className="absolute">
          <Image
            src="/process/RedArrowIcon.png"
            alt="Replacement Arrow"
            width={28}
            height={28}
            className="object-contain -rotate-135 sm:w-[20px] sm:h-[20px] lg:w-[28px] lg:h-[28px] xl:w-[36px] xl:h-[36px]"
          />
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute right-8 -bottom-6 sm:right-10 sm:-bottom-7 lg:right-12 lg:-bottom-7 xl:right-16 xl:-bottom-9 w-[80px] sm:w-[110px] lg:w-[100px] xl:w-[140px] h-12 sm:h-14 lg:h-12 xl:h-16 bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[35px] sm:blur-[40px] lg:blur-[35px] xl:blur-[50px] rounded-full pointer-events-none" />
    </button>
  );
};

export default ToggleCard;
