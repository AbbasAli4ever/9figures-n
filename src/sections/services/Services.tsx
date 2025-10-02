"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceCard from "@/src/components/serviceComponents/ServiceCard";

gsap.registerPlugin(ScrollTrigger);

const Services: React.FC = () => {
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || cardsRef.current.length === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center center",
        end: "+=100%",
        scrub: 0.5, // smooth scrub
        pin: true,
      },
    });

    // Heading animation
    if (textRef.current) {
      gsap.fromTo(
      textRef.current,
      { xPercent: 100, opacity: 0.2 },
      {
        xPercent: 0,
        opacity: 1,
        ease: "power4.out",
        duration: 2,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 40%", // heading anim kicks in later
          end: "bottom top",
          scrub: 1,
        },
      }
    );
    }

    // Cards animation
    tl.fromTo(
      cardsRef.current,
      { x: 200, opacity: 0, rotate: 5 },
      {
        x: 0,
        opacity: 1,
        rotate: 0,
        ease: "power4.out",
        stagger: 0.4, // nice flowing delay
        duration: 2,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 20%',
          end: 'bottom top',
          scrub: 1,
        },
      },
      "-=0.8" // overlap a bit with heading
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-auto w-full flex flex-col items-center justify-center bg-[#0c0c0c] overflow-hidden pb-20"
      id="services"
    >
      <h1
        ref={textRef}
        className="text-[20vw] font-bold uppercase text-white/10 whitespace-nowrap"
      >
        SERVICES
      </h1>
      <h2 className="absolute top-10 sm-top-20 md:top-40 lg:top-50 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 sm:mb-4 md:mb-6 text-center">Our Services</h2>

      <div className="flex flex-wrap justify-center items-center gap-8 px-4">
        {[
          {
            heading: "Digital<br/>Marketing",
            img: "/services/serviceCard/Dmart.png",
            alt: "Digital Marketing",
            features: [
              "Paid Ads (Meta, TikTok, Google, YouTube)",
              "Performance Marketing (CRO, funnels, landing pages)",
              "Email & SMS Marketing",
              "SEO that actually ranks",
            ],
            rotate: "-rotate-12",
          },
          {
            heading: "Creative<br/>Studio",
            img: "/services/serviceCard/LightIcon.png",
            alt: "Creative Studio",
            features: [
              "Ad Creative Production (UGC, video, motion graphics)",
              "Branding & Visual Identity",
              "Social Media Content Strategy",
              "Website & Landing Page Design",
            ],
            rotate: "rotate-12",
          },
          {
            heading: "Creative<br/>Design",
            img: "/services/serviceCard/GrowIcon.png",
            alt: "Creative Design",
            features: [
              "Full-funnel strategy (from awareness to retention)",
              "Scaling eCommerce brands from 6 → 9 figures",
              "Data analytics & reporting",
            ],
            rotate: "-rotate-12",
          },
        ].map((card, i) => (
          <div
            key={i}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
          >
            <ServiceCard
              heading={card.heading}
              imageSrc={card.img}
              imageAlt={card.alt}
              features={card.features}
              rotate={card.rotate}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
