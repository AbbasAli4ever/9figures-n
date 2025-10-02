"use client";

import Image from "next/image";

const SliderItem: React.FC = () => {
  return (
    <div className="relative sm:w-[45vw] sm:h-[45vw] md:w-[350px] md:h-[350px] flex flex-col items-center justify-start">
      {/* Image Outside */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-[45vw] h-[45vw] sm:w-[30vw] sm:h-[30vw] md:w-[200px] md:h-[200px] z-20">
        <Image
          src="/Slider/globeImg.gif"
          alt="Slider Image"
          fill
          className="object-contain"
          priority
          unoptimized
        />
      </div>

      {/* Circle Container */}
      <div
        className="relative w-[45vw] h-[45vw] sm:w-[30vw] sm:h-[30vw] md:w-[250px] md:h-[250px] bg-[#1F1615] rounded-full text-center flex flex-col items-center justify-center px-4 py-6 overflow-hidden z-10"
        style={{ boxShadow: "inset 0 0 40px gray" }}
      >
        {/* Text */}
        <p className="mt-[25%] text-white text-xs sm:text-sm md:text-base font-semibold">
          Your Image Title
        </p>

        {/* Glow Effect */}
        <div className="absolute -bottom-0 right-1/2 translate-x-1/2 w-3/4 h-1/4 bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[50px] rounded-full pointer-events-none" />
      </div>
    </div>
  );
};

export default SliderItem;
