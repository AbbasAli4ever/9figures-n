"use client";

import React from "react";
import Slider from "./Slider";

const CurvedLines: React.FC = () => {
  const lines = 5;
  const vbWidth = 1400;
  const vbHeight = 400;
  const margin = -20;
  const gap = (vbHeight - 2 * margin) / (lines - 1);
  const baseCurve = gap * 0.9;
  const curveMultipliers = [2, 1, 0.0001, -1, -2];
  const strokeWidth = 0.5;

  return (
    <div
      className="
        relative w-full 
        h-[250px] sm:h-[300px] md:h-[450px] 
        bg-transparent overflow-visible mt-20 sm:mt-32 md:mt-40
      "
    >
      <svg
        viewBox={`0 0 ${vbWidth} ${vbHeight}`}
        className="absolute w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <defs>
          <linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="12%" stopColor="red" stopOpacity="0.65" />
            <stop offset="88%" stopColor="red" stopOpacity="0.65" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {Array.from({ length: lines }).map((_, i) => {
          const y = margin + gap * i;
          const controlY = y + baseCurve * curveMultipliers[i];
          const d = `M 0 ${y} Q ${vbWidth / 2} ${controlY} ${vbWidth} ${y}`;
          return (
            <path
              key={i}
              d={d}
              stroke="url(#fade)"
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <Slider />
    </div>
  );
};

export default CurvedLines;
