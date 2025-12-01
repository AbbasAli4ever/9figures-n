"use client";

import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const heroCards = [
  {
    number: "1",
    title: "We Research, Deep",
    description:
      "Minimize risk by learning into your customer, market, unique product mechanism and huge amounts of historical data points",
  },
  {
    number: "2",
    title: "We Build, Fast.",
    description:
      "100s of proven to work ads, custom funnels, unbeatable offers, consistent emails and strategy under one efficient roof",
  },
  {
    number: "3",
    title: "We Test, A Lot.",
    description: "It takes us 3 days to test and rebuild creatives. We move.",
  },
];

const heroImages = [
  {
    src: "/rectangle-1690.png",
    alt: "Rectangle",
  },
  {
    src: "/rectangle-1691.png",
    alt: "Rectangle",
  },
  {
    src: "/rectangle-1692.png",
    alt: "Rectangle",
  },
];

export const HeroSection = (): JSX.Element => {
   const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) controls.start({ opacity: 1, y: 0 });
    else controls.start({ opacity: 0, y: 20 });
  }, [isInView, controls]);
  return (
    <section className="flex flex-col w-full items-center gap-12 px-0 py-[150px] relative">
      {/* Heading */}
      <div ref={ref} className="flex flex-col w-full max-w-[926px] items-center justify-center gap-4 relative text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        transition={{ duration: 0.8 }}
        className="text-[66px] font-bold text-[#c4c7d9] leading-[72.6px]"
      >
        No Magic, Only Data and Processes That{" "}
        <span className="font-semibold italic text-[#ffdd00]">Scaled</span> Brands Like Yours
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center text-[#fffefe99] max-w-[682px]"
      >
        Managing tens of millions of dollars of adspend lets us minimize your risks and develop unbeatable processes.
      </motion.p>
    </div>

      {/* Images + Cards */}
      <div className="flex items-center justify-center relative self-stretch w-full gap-4 px-4">
        {heroImages.map((image, index) => (
          <AnimatedHeroCard
            key={`hero-item-${index}`}
            image={image}
            card={heroCards[index]}
          />
        ))}
      </div>
    </section>
  );
};

const AnimatedHeroCard = ({ image, card }: { image: any; card: any }) => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { margin: "-100px 0px -100px 0px", once: false });

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0 });
    } else {
      controls.start({ opacity: 0, y: 50 });
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.8 }}
      className="relative w-[392px] h-[608px] flex-shrink-0"
    >
      <img
        className="w-full h-full object-cover rounded-[20px]"
        alt={image.alt}
        src={image.src}
      />

      {/* Card overlay */}
      <div className="w-[392px] h-[174px] justify-center gap-2.5 pt-[60px] pb-6 px-6 bg-[#dfe5f91a] rounded-[30px] shadow-[6px_9px_24px_#0809161a,23px_36px_43px_#08091617,51px_82px_58px_#0809160d,91px_145px_69px_#08091603,142px_227px_75px_transparent,inset_-4px_17px_69px_#ffffff40] backdrop-blur-[11px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(11px)_brightness(100%)] flex items-start absolute bottom-[30px] left-0">
        <p className="flex-1 mt-[-1.00px] font-medium text-dart-contente0e6fa text-base leading-6 relative [font-family:'Outfit',Helvetica] tracking-[0]">
          {card.description}
        </p>

        <div className="flex w-[342px] items-center gap-4 p-4 absolute top-[-34px] left-[calc(50%_-_171px)] bg-[#effb81] rounded-[20px]">
          <div className="flex flex-col w-9 h-9 items-center justify-center gap-2.5 p-2.5 relative bg-black rounded-[5655px] shadow-[0px_1px_2px_#0000001a,0px_3px_3px_#00000017,1px_7px_4px_#0000000d,2px_12px_5px_#00000003,3px_20px_6px_transparent]">
            <span className="relative self-stretch mt-[-7.00px] mb-[-5.00px] font-h4-CARD text-dart-contente0e6fa text-[length:var(--h4-CARD-font-size)] text-center">
              {card.number}
            </span>
          </div>
          <h4 className="relative w-fit font-h4-CARD text-headings text-[length:var(--h4-CARD-font-size)] text-center whitespace-nowrap">
            {card.title}
          </h4>
        </div>
      </div>
    </motion.div>
  );
};
