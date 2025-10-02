"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutCard from "@/src/components/aboutComponents/AboutCard";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { xPercent: 100 }, // start hidden on right
      {
        xPercent: 0, // move to original position
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top bottom", // when section enters viewport
          end: "bottom top", // until it leaves
          scrub: 1.2, // sync with scroll
        },
      }
    );
  }, []);

  return (
    <section
      className="relative h-auto w-full flex flex-col items-center justify-center bg-[#0c0c0c] overflow-hidden mt-0 lg-mt-10 pb-30  "
      id="about"
    >
      <h1
        ref={textRef}
        className="text-[20vw] font-bold uppercase text-white/10 whitespace-nowrap"
      >
        ABOUT&nbsp;US
      </h1>

      <AboutCard
        title="Who We Are"
        line1="9 Figures is a digital marketing and creative agency built for brands that want more than likes — they want loyal customers and revenue growth.
"
        line2="We blend data-driven strategies with scroll-stopping creativity to make your brand impossible to ignore. Whether you’re launching, scaling, or rebranding
— we help you win."
      />
    </section>
  );
};

export default About;
