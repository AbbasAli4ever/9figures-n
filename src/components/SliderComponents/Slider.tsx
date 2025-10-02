"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import SliderItem from "./SliderItem";

const slides = [
  { id: 1, title: "Slide 1" },
  { id: 2, title: "Slide 2" },
  { id: 3, title: "Slide 3" },
  { id: 4, title: "Slide 4" },
  { id: 5, title: "Slide 5" },
];

export default function Slider() {
  const [activeIndex, setActiveIndex] = useState(2);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);  
  const [slideWidth, setSlideWidth] = useState(300);

  useEffect(() => {
    const updateSlideWidth = () => {
      if (window.innerWidth < 768) { // Mobile and sm breakpoints
        setSlideWidth(window.innerWidth * 0.7); 
      } else if (window.innerWidth < 1024) { // md breakpoint
        setSlideWidth(300);
      } else {
        setSlideWidth(350); // lg and up
      }
    };

    updateSlideWidth();
    window.addEventListener("resize", updateSlideWidth);

    return () => {
      window.removeEventListener("resize", updateSlideWidth);
    };
  }, []); 

 const getCircularDistance = (i: number, j: number) => {
    const len = slides.length;
    const diff = Math.abs(i - j);
    return Math.min(diff, len - diff);
  };

  useEffect(() => {
    if (!itemsRef.current.length) return;

    const len = slides.length;

    itemsRef.current.forEach((el, index) => {
      if (!el) return;

      const distance = getCircularDistance(index, activeIndex);
      let scale = 0.8;
      let opacity = 0.2;
      let zIndex = 1;

      if (distance === 0) {
        scale = 1.2;
        opacity = 1;
        zIndex = 10;
      } else if (distance === 1) {
        scale = 1.0;
        opacity = 0.8;
        zIndex = 5;
      }

      // ✅ circular offset
      let rawOffset = index - activeIndex;
      if (rawOffset > len / 2) rawOffset -= len;
      if (rawOffset < -len / 2) rawOffset += len;
      const offset = rawOffset * slideWidth;

      // ✅ If a slide is "jumping" across edges, hide and set instantly
      if (Math.abs(rawOffset) >= len / 2) {
        gsap.set(el, { x: offset, scale, opacity, zIndex });
      } else {
        gsap.to(el, {
          x: offset,
          scale,
          opacity,
          zIndex,
          duration: 0.5,
          ease: "power3.out",
        });
      }
    });
  }, [activeIndex, slideWidth]);

  return (
    <div className="absolute -top-20 flex items-center justify-center w-full h-[500px] sm:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          ref={(el: HTMLDivElement | null) => {
            itemsRef.current[index] = el;
          }}
          className="absolute cursor-pointer overflow-visible"
          onClick={() => setActiveIndex(index)}
        >
          <SliderItem/>
        </div>
      ))}
    </div>
  );
}
