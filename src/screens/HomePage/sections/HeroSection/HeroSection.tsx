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
    <section className="flex flex-col w-full mt-[-230px] sm:mt-0 items-center gap-4 sm:gap-10 md:gap-12 px-0 sm:px-6 md:px-8 py-0 sm:py-20 md:py-[150px] relative">
      {/* Heading */}
      <div ref={ref} className="flex flex-col w-full max-w-[340px] sm:max-w-[600px] md:max-w-[800px] lg:max-w-[926px] items-center justify-center gap-3 sm:gap-4 relative text-center">


  <div className="absolute left-[-160px] top-18 h-[400px] w-[600px] blur-[100px] -z-999"
       style={{ background: "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)" }}>
  </div>



        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          transition={{ duration: 0.8 }}
          className="text-[20px] sm:text-[42px] md:text-[54px] lg:text-[66px] font-bold text-[#c4c7d9] leading-[26px] sm:leading-[48px] md:leading-[60px] lg:leading-[72.6px] z-10"
          style={{ fontFamily: "'Outfit', Helvetica" }}
        >
          No Magic, Only Data <br className="block sm:hidden"/> and Processes <br className="block sm:hidden"/>That{" "}
          <span className="font-semibold italic text-[#ffdd00]" style={{ fontFamily: "'Playfair Display', Helvetica" }}>
            Scaled
          </span>{" "}
          Brands Like <br className="block sm:hidden"/>Yours
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-[#fffefe99] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[15px] sm:leading-[24px] md:leading-[26px] lg:leading-[28px] max-w-[270px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[682px]"
          style={{ fontFamily: "'Outfit', Helvetica" }}
        >
          Managing tens of millions of dollars of adspend lets us minimize your risks and develop unbeatable processes.
        </motion.p>
      </div>

      {/* Images + Cards */}
      <div className="flex flex-col md:flex-col lg:flex-col xl:flex-row  items-center justify-center relative w-full ">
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
      className="relative w-full max-w-[100vw] sm:max-w-[380px] md:max-w-[320px] lg:max-w-[479px] h-[500px] sm:h-[560px] md:h-[580px] lg:h-[608px] flex-shrink-0"
    >
      <img
        className="w-full h-full object-cover z-10"
        alt={image.alt}
        src={image.src}
      />

      {/* Card overlay */}
      <div className="w-[85%] sm:w-[300px] md:w-[285px] lg:w-[340px] left-1/2 -translate-x-1/2 h-auto min-h-[140px] sm:min-h-[160px] md:min-h-[174px] justify-center gap-2 sm:gap-2.5 pt-[50px] sm:pt-[55px] md:pt-[60px] pb-5 sm:pb-6 px-5 sm:px-6 bg-[#dfe5f91a] rounded-[24px] sm:rounded-[28px] md:rounded-[30px] shadow-[6px_9px_24px_#0809161a,23px_36px_43px_#08091617,51px_82px_58px_#0809160d,91px_145px_69px_#08091603,142px_227px_75px_transparent,inset_-4px_17px_69px_#ffffff40] backdrop-blur-[11px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(11px)_brightness(100%)] flex items-start absolute bottom-[20px] sm:bottom-[25px] md:bottom-[30px] left-0">
        <p className="flex-1 mt-[-1.00px] font-medium text-[#e0e6fa] text-[13px] sm:text-[14px] md:text-[15px] lg:text-base leading-[18px] sm:leading-[20px] md:leading-[22px] lg:leading-6 relative tracking-[0]" style={{ fontFamily: "'Outfit', Helvetica" }}>
          {card.description}
        </p>

        <div className="flex w-[calc(100%_-_32px)] sm:w-[calc(100%_-_40px)] items-center gap-3 sm:gap-4 p-3 sm:p-4 absolute top-[-28px] sm:top-[-32px] md:top-[-34px] left-[50%] translate-x-[-50%] bg-[#effb81] rounded-[16px] sm:rounded-[18px] md:rounded-[20px]">
          <div className="flex flex-col w-8 h-8 sm:w-9 sm:h-9 items-center justify-center gap-2.5 p-2 sm:p-2.5 relative bg-black rounded-full shadow-[0px_1px_2px_#0000001a,0px_3px_3px_#00000017,1px_7px_4px_#0000000d,2px_12px_5px_#00000003,3px_20px_6px_transparent]">
            <span className="relative self-stretch mt-[-6.00px] mb-[-4.00px] sm:mt-[-7.00px] sm:mb-[-5.00px] font-bold text-[#e0e6fa] text-[16px] sm:text-[18px] md:text-[20px] text-center" style={{ fontFamily: "'Outfit', Helvetica" }}>
              {card.number}
            </span>
          </div>
          <h4 className="relative flex-1 font-bold text-[#0d0f1c] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-left whitespace-nowrap" style={{ fontFamily: "'Outfit', Helvetica" }}>
            {card.title}
          </h4>
        </div>
  <div
  className="absolute left-0 top-0 h-[200px] w-full blur-[100px] -z-10"
  style={{
    background: "linear-gradient(90deg, #A521BF 0%, rgba(165,33,191,0) 40%)",
  }}
></div>


      </div>
    </motion.div>
  );
};

export default HeroSection;