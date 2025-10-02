"use client";

import React, { useState, useRef, useEffect } from "react";
import MainCard from "@/src/components/processComponents/MainCard";
import ToggleCard from "@/src/components/processComponents/ToggleCard";
import gsap from "gsap";

const toggleData = [
  {
    id: 1,
    title: "Audit & Strategy",
    description: "We dig into your brand, market, and numbers.",
    image: "/process/Chess.png",
    cardWidth: 600,
    cardHeight: 600,
  },
  {
    id: 2,
    title: "Creative & Media",
    description: "We craft compelling creatives and media strategies.",
    image: "/process/MobileIcon.png",
    cardWidth: 450,
    cardHeight: 450,
  },
  {
    id: 3,
    title: "Optimize & Scale",
    description: "We optimize performance and scale your growth.",
    image: "/process/GrowIcon.png",
    cardWidth: 500,
    cardHeight: 500,
  },
];

const Process: React.FC = () => {
  const [active, setActive] = useState(toggleData[0]);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (headingRef.current) {
      const text = headingRef.current;
      const chars = text.innerText.split("");

      // Wrap each character in span
      text.innerHTML = chars
        .map(
          (char) =>
            `<span class="inline-block opacity-0 translate-y-6">${char}</span>`
        )
        .join("");

      const spans = text.querySelectorAll("span");

      // Create repeating "pump out" wave animation
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });

      tl.to(spans, {
        opacity: 1,
        y: 0,
        scale: 1.1,
        duration: 0.5,
        ease: "back.out(1.7)", // bounce-y effect
        stagger: 0.05,
      }).to(
        spans,
        {
          scale: 1,
          duration: 0.2,
          ease: "power1.out",
          stagger: 0.03,
        },
        "-=0.3"
      );
    }
  }, []);

  return (
    <section
      id="process"
      className="w-full h-auto flex flex-col items-center justify-center text-white px-4 sm:px-6 lg:px-12 py-20 lg:py-40  bg-[url('/process/backgroundImg.png')] bg-no-repeat bg-cover bg-top-center relative"
      
    >
      {/* Heading top-right */}
      <h2
        ref={headingRef}
        className="absolute top-15 lg:top-30 left-12 text-2xl sm:text-3xl lg:text-4xl font-bold text-white"
      >
        How&nbsp;We&nbsp;Work
      </h2>

      <div
        className="
          flex flex-col-reverse lg:flex-row 
          items-center lg:items-start
          gap-8 lg:gap-16 w-full max-w-7xl mt-10
        "
      >
        {/* Left: Toggle Cards */}
        <div
          className="
            flex flex-row lg:flex-col 
            gap-4 sm:gap-6 
            w-full lg:w-1/3 justify-center lg:justify-start
          "
        >
          {toggleData.map((item) => (
            <ToggleCard
              key={item.id}
              title={`${item.id}. ${item.title}`}
              active={active.id === item.id}
              onClick={() => setActive(item)}
            />
          ))}
        </div>

        {/* Right: Main Card */}
        <div className="w-full lg:w-2/3 flex justify-center">
          <MainCard
            title={active.title}
            description={active.description}
            image={active.image}
            cardWidth={active.cardWidth}
            cardHeight={active.cardHeight}
          />
        </div>
      </div>
    </section>
  );
};

export default Process;
