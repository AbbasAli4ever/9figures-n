"use client";

import Testimonial from "@/src/components/aboutComponents/aboutPage/Testimonial";
import WhatWeDo from "@/src/components/aboutComponents/aboutPage/WhatWeDo";
import Image from "next/image";

export default function About() {
  return (
    <div className="w-full bg-black text-white py-12 sm:py-16 lg:py-20" id="about">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center gap-3 my-8 sm:my-12 md:my-16 px-4 text-center">
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          About Us
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 max-w-2xl">
          How we can help you?
        </p>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center justify-items-center px-4">
        {/* Left Content */}
        <div className="flex flex-col gap-4 sm:gap-6 text-center md:text-left">
          <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug">
            9 Figures is a digital marketing & <br className="hidden sm:block" /> creative agency.
          </h2>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
            We help brands stand out, sell more, <br className="hidden sm:block" />
            and grow faster with bold ideas and <br className="hidden sm:block" />
            powerful execution.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-6">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold">100%</span>
              <span className="text-xs sm:text-sm text-gray-400 text-center md:text-left">
                Independent & <br /> in-house
              </span>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold">10+</span>
              <span className="text-xs sm:text-sm text-gray-400 text-center md:text-left">
                Years crafting growth <br /> driven campaigns
              </span>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl sm:text-2xl md:text-3xl font-bold">50+</span>
              <span className="text-xs sm:text-sm text-gray-400 text-center md:text-left">
                Brands scaled <br /> across industries
              </span>
            </div>
          </div>
        </div>

        {/* Right Image Card */}
        <div
          className="relative w-[260px] sm:w-[300px] md:w-[350px] lg:w-[400px] aspect-square bg-[#1F1615] rounded-2xl flex items-end justify-end overflow-hidden z-0 p-4 sm:p-6 lg:p-8"
          style={{ boxShadow: "inset 0 0 5px gray" }}
        >
          {/* Image positioned bottom-right */}
          <div className="absolute bottom-0 right-0 w-[140px] sm:w-[180px] md:w-[220px] lg:w-[300px] h-auto">
            <Image
              src="/about/aboutPage/build.png"
              alt="Decorative"
              width={300}
              height={300}
              className="object-contain"
              priority
            />
          </div>

          {/* Gradient glow effect */}
          <div className="absolute -bottom-8 sm:-bottom-10 right-8 sm:right-12 md:right-16 w-24 sm:w-32 md:w-40 lg:w-48 h-12 sm:h-16 md:h-20 bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[40px] rounded-full pointer-events-none" />
        </div>
      </div>

      {/* WhatWeDo Section (unchanged) */}
      <WhatWeDo />
      <Testimonial/>
    </div>
  );
}
