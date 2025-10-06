"use client";

import Image from "next/image";

interface MainCardProps {
  title: string;
  description: string;
  image: string;
  cardWidth: number;
  cardHeight: number;
}

const MainCard: React.FC<MainCardProps> = ({
  title,
  description,
  image,
  cardWidth,
  cardHeight,
}) => {
  return (
    <div
      className="
        relative 
        w-full max-w-[700px] 
        h-auto min-h-[300px] 
        bg-[#1F1615] 
        rounded-2xl 
        flex flex-col md:flex-row 
        px-5 sm:px-8 py-11 
        overflow-hidden
      "
      style={{ boxShadow: "inset 0 0 5px gray" }}
    >
      {/* Background Big Text */}
      <div className="absolute top-3 inset-0 flex justify-center items-start z-0">
        <h1
          className="font-bold text-white/10 whitespace-nowrap pointer-events-none select-none leading-none"
          style={{ fontSize: "4vw" }} // scales with viewport
        >
          {title}
        </h1>
      </div>

      {/* Left Content */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl mt-6 md:mt-0 font-bold text-white">
          {title}
        </h2>
        <p className="text-base sm:text-lg mt-3 text-gray-200">{description}</p>
      </div>

      {/* Right Image */}
      <div className="relative z-10 w-full md:w-1/2 flex justify-center md:justify-end items-end mt-6 md:mt-0">
        <Image
          src={image}
          alt={title}
          width={cardWidth}
          height={cardHeight}
          className="object-contain max-h-[220px] sm:max-h-[280px] lg:max-h-[350px] w-auto"
        />
      </div>

      {/* Glow Effect */}
      <div className="absolute right-6 bottom-0 w-[60%] h-[120px] bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[60px] rounded-full pointer-events-none" />
    </div>
  );
};

export default MainCard;
