"use client";

import React from "react";

interface ButtonProps {
  text: string;
  width?: string;
  height?: string;
  textSize?: string; // Tailwind text size class e.g., "text-sm", "text-lg"
}

const Button: React.FC<ButtonProps> = ({ text, width, height, textSize }) => {
  return (
    <button
      className={`
        group relative overflow-hidden rounded-[3px] 
        bg-gradient-to-r from-[#D12020] to-[#791010] 
        px-8 py-2 text-white 
        ${width ? width : ""} ${height ? height : ""}
      `}
    >
      {/* Button Text */}
      <span
        className={`
          relative z-10 
          transition-colors duration-500 
          group-hover:text-[#D12020] text-sm md:text-base
          ${textSize ? textSize : "text-base"}  // 👈 default size if none passed
        `}
      >
        {text}
      </span>

      {/* Hover Effect Wrapper */}
      <span className="absolute inset-0 overflow-hidden rounded-[3px]">
        <span
          className="
            absolute left-0 aspect-square w-full origin-center 
            -translate-x-full rounded-full bg-white/90 
            blur-sm
            transition-all duration-500 ease-out
            group-hover:-translate-x-0 group-hover:scale-150
          "
        ></span>
      </span>
    </button>
  );
};

export default Button;
