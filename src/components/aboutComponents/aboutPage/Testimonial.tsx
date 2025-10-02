"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const testimonials = [
  {
    image: "/about/aboutPage/testimonials/user1.png",
    text: "Since Implementing MedPool CRM, Our Practice Has Witnessed A Remarkable Shift. Streamlined Workflows, Precise Analytics, And Effortless Patient Management Have Elevated Our Efficiency.",
    name: "Sarah Hasibuan",
    role: "Admin Officer, Hasta Husada",
  },
  {
    image: "/about/aboutPage/testimonials/user2.png",
    text: "MedPool CRM transformed how we manage patients. The automation tools save us hours weekly and keep everything running smoothly.",
    name: "David Miller",
    role: "Practice Manager, HealthyLife Clinic",
  },
  {
    image: "/about/aboutPage/testimonials/user1.png",
    text: "Our team collaborates better than ever. The seamless workflows and analytics provide us with clarity and efficiency.",
    name: "Emily Carter",
    role: "Operations Head, Wellness Center",
  },
  {
    image: "/about/aboutPage/testimonials/user2.png",
    text: "With MedPool CRM, scheduling, reporting, and follow-ups are effortless. It has boosted both staff productivity and patient satisfaction.",
    name: "Michael Johnson",
    role: "Director, PrimeCare Hospital",
  },
];

const Testimonial = () => {
  const [current, setCurrent] = useState(0);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

  // Auto switch
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (current + 1) % testimonials.length;
      animateImageSwap(current, nextIndex);
      setCurrent(nextIndex);
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);

  const animateImageSwap = (prev: number, next: number) => {
    imagesRef.current.forEach((el, index) => {
      if (!el) return;

      if (index === next) {
        gsap.fromTo(
          el,
          { x: 40, y: 40, scale: 0.9, opacity: 0, zIndex: 10 },
          {
            duration: 0.8,
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            zIndex: 20,
            ease: "power3.out",
          }
        );
      } else if (index === prev) {
        gsap.to(el, {
          duration: 0.8,
          x: -40,
          y: -40,
          scale: 0.9,
          opacity: 0.6,
          zIndex: 10,
          ease: "power3.out",
        });
      } else {
        gsap.to(el, {
          duration: 0.8,
          x: -20,
          y: -20,
          scale: 0.9,
          opacity: 0.5,
          zIndex: 5,
          ease: "power3.out",
        });
      }
    });
  };

  return (
    <div className="relative flex items-center justify-center w-full px-4">
      <div
        className="relative bg-[#1F1615] w-full md:w-[90%] lg:w-[80%] xl:w-[70%] 
                   min-h-[450px] sm:min-h-[500px] lg:min-h-[550px] 
                   p-4 sm:p-6 md:p-8 lg:p-10 
                   rounded-xl flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-10 
                   overflow-hidden z-0 py-10"
        style={{ boxShadow: "inset 0 0 4px gray" }}
      >
        {/* Image Stack */}
        <div className="relative w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] lg:w-[360px] lg:h-[360px] flex-shrink-0">
          {testimonials.map((t, index) => (
            <div
              key={index}
              ref={(el) => {
                if (imagesRef.current) imagesRef.current[index] = el;
              }}
              className="absolute top-0 left-0 w-full h-full rounded-xl overflow-hidden"
              style={{ zIndex: index === current ? 20 : 5 }}
            >
              <Image src={t.image} alt={t.name} fill className="object-cover" />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col items-start text-left max-w-xl px-2 sm:px-4">
          <span className="bg-red-600/90 text-white px-3 py-1 rounded-full text-xs sm:text-sm mb-4">
            Testimonials
          </span>
          <p className="text-gray-100 text-sm sm:text-base md:text-lg leading-relaxed mb-6">
            “{testimonials[current].text}”
          </p>
          <h3 className="text-white font-semibold text-base sm:text-lg md:text-xl">
            {testimonials[current].name}
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base">
            {testimonials[current].role}
          </p>

          {/* Dots */}
          <div className="flex w-full justify-end gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  animateImageSwap(current, index);
                  setCurrent(index);
                }}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition ${
                  current === index ? "bg-red-600" : "bg-gray-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Glow */}
        <div className="absolute -bottom-12 right-6 w-28 sm:w-36 md:w-40 h-28 sm:h-32 md:h-36 
                        bg-gradient-to-tr from-[#D12020]/40 via-[#D12020]/60 to-transparent 
                        blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />
      </div>
    </div>
  );
};

export default Testimonial;
