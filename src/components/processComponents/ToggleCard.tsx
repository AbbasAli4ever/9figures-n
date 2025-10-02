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
        w-[300px] h-[90px]       /* base for mobile */
        sm:w-[340px] sm:h-[100px] /* tablet */
        lg:w-[390px] lg:h-[120px] /* desktop */
        rounded-2xl 
        flex px-4 sm:px-6 py-6 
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
      <h3 className="text-[10px] sm:text-[20px] lg:text-2xl font-bold text-white">
        {title}
      </h3>

      {/* Arrow Icon Container */}
      <div
        className="relative 
          w-[36px] h-[36px] sm:w-[44px] sm:h-[44px] lg:w-[50px] lg:h-[50px] 
          bg-[#1F1615] rounded-2xl 
          flex justify-center items-center cursor-pointer overflow-hidden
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
            width={32}
            height={32}
            className="object-contain -rotate-135 sm:w-[36px] sm:h-[36px] lg:w-[40px] lg:h-[40px]"
          />
        </div>

        {/* Replacement Arrow */}
        <div ref={duplicateRef} className="absolute">
          <Image
            src="/process/RedArrowIcon.png"
            alt="Replacement Arrow"
            width={32}
            height={32}
            className="object-contain -rotate-135 sm:w-[20px] sm:h-[20px] lg:w-[40px] lg:h-[40px]"
          />
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute right-10 -bottom-8 sm:right-12 sm:-bottom-8 lg:right-20 lg:-bottom-10 w-[100px] sm:w-[130px] lg:w-[150px] h-14 sm:h-16 lg:h-20 bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[40px] sm:blur-[45px] lg:blur-[50px] rounded-full pointer-events-none" />
    </button>
  );
};

export default ToggleCard;
