"use client";

import Image from "next/image";

interface ServiceCardProps {
  heading: string;
  imageSrc: string;
  imageAlt: string;
  features: string[];
  rotate?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  heading,
  imageSrc,
  imageAlt,
  features,
  rotate,
}) => {
  return (
    <div
      className={`relative w-[85%] sm:w-[75%] md:w-[260px] md:h-[300px] lg:w-[350px] lg:h-[400px] bg-[#1F1615] rounded-2xl text-left flex flex-col justify-end px-3 sm:px-4 md:px-5 py-5 md:py-6 lg:py-8 overflow-hidden z-0 ${rotate}`}
      style={{ boxShadow: "inset 0 0 5px gray" }}
    >
      {/* Tilted Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={100}
        height={100}
        className="absolute -top-6 sm:-top-8 md:-top-0 -right-2 w-[120px] sm:w-[140px] md:w-[180px] lg:w-[195px] h-auto rotate-12"
      />

      {/* Card Content */}
      <h2
        className="text-md sm:text-lg md:text-xl lg:text-3xl font-bold mb-2 sm:mb-3 md:mb-4"
        dangerouslySetInnerHTML={{ __html: heading }}
      />

      <ul className="space-y-1 sm:space-y-2 md:space-y-3">
        {features.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <Image
              src="/services/serviceCard/Estaric.png"
              alt="bullet point"
              width={16}
              height={16}
              className="mt-1 w-[16px] sm:w-[18px] md:w-[22px] lg:w-[26px]"
            />
            <span className="text-xs sm:text-sm lg:text-base">{item}</span>
          </li>
        ))}
      </ul>

      {/* Glow Effect */}
      <div className="absolute -bottom-8 sm:-bottom-10 right-10 sm:right-12 md:right-14 lg:right-16 w-28 sm:w-36 md:w-44 lg:w-50 h-16 sm:h-18 md:h-20 lg:h-22 bg-gradient-to-tr from-[#D12020]/50 via-[#D12020]/70 to-transparent blur-[40px] rounded-full pointer-events-none" />
    </div>
  );
};

export default ServiceCard;
