"use client";

import React, { useRef, useEffect } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";

const successStories = [
  {
    imagePosition: "top",
    imageSrc: "/rectangle-1694.png",
    imageRounded:
      "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#823be7]",
    cardRounded:
      "rounded-[12px_12px_20px_20px] lg:rounded-[16px_16px_30px_30px]",
    logoBg: "bg-[#2c0b5a]",
    logoSrc: "/image-15.png",
    logoWidth: "w-[59px]",
    logoHeight: "h-[30px]",
    text: "From spending $45k/month to $250k/ month while lowering nCAC by 60-70% in 60 days.",
    textColor: "text-white",
  },
  {
    imagePosition: "bottom",
    imageSrc: "/rectangle-1694-1.png",
    imageRounded:
      "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#4187fb]",
    cardRounded:
      "rounded-[12px_12px_20px_20px] lg:rounded-[30px_30px_16px_16px]",
    logoBg: "bg-[#022663]",
    logoSrc: "/image-317.png",
    logoWidth: "w-[105px]",
    logoHeight: "h-10",
    text: "From $35k/month to $211k/month in 2 months.",
    textColor: "text-white",
  },
  {
    imagePosition: "top",
    imageSrc: "/rectangle-1694-2.png",
    imageRounded:
      "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#f0fb88]",
    cardRounded:
      "rounded-[12px_12px_20px_20px] lg:rounded-[16px_16px_30px_30px]",
    logoBg: "bg-[#596203]",
    logoSrc: "/image-316.png",
    logoWidth: "w-[282px]",
    logoHeight: "h-[49px]",
    text: "From $0 to $670k/month in 14 months for a US supplement brand.",
    textColor: "text-headings",
  },
];

export const PricingSection = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  const headingVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8 },
    }),
  };

  return (
    <section
      className="flex flex-col relative items-center justify-center gap-8 lg:gap-12 px-0 lg:px-[100px] py-0 lg:py-[150px] w-full"
      ref={ref}
    >
      {/* Heading */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="flex flex-col items-center justify-center gap-3 lg:gap-4 w-full max-w-[1240px] px-4"
      >
        <div
          className="absolute hidden sm:block left-[-500px] -top-[100px] h-[1200px] w-[1000px] blur-[100px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
        ></div>
         <div
          className="absolute hidden sm:block right-[-200px] -bottom-[600px] h-[1200px] w-[1000px] blur-[100px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
          
        ></div>
        <div
          className="absolute right-[-200px] -bottom-[600px] h-[400px] w-[400px] blur-[100px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
          
        ></div>
        <motion.h2
          variants={headingVariant}
          className="font-normal text-transparent text-[24px] sm:text-[32px] lg:text-[66px] text-center tracking-[0] leading-[1.1] lg:leading-[72.6px]"
        >
          <span className="font-[Playfair] font-normal italic text-[#ffdd00]">
            Success
          </span>
          <span className="font-[Outfit] font-medium text-white"> Stories</span>
        </motion.h2>
        <motion.p
          variants={headingVariant}
          className="w-full max-w-[682px] text-[10px] sm:text-[16px] lg:text-[20px] font-medium text-[#fffefe99] text-center leading-[1.5]"
        >
          We let results speak for themselves.
        </motion.p>
      </motion.div>

      {/* Cards */}
      <div className="flex flex-col z-10 xl:flex-row w-full max-w-[1240px] items-stretch gap-4 lg:gap-8 px-4 lg:px-0">
        {successStories.map((story, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            animate={controls}
            variants={cardVariant}
            className="flex flex-col items-center gap-3 lg:gap-4 flex-1 w-full"
          >
            {story.imagePosition === "top" && (
              <img
                className={`w-full h-[450px] lg:h-[500px] ${story.imageRounded} object-cover`}
                alt="Success story"
                src={story.imageSrc}
              />
            )}

            <Card
              className={`
    ${story.cardBg} ${story.cardRounded}
    border-0 shadow-none 
    w-full h-[180px] 
    xl:w-full max-w-full overflow-visible
    min-h-[160px] sm:min-h-[180px] lg:min-h-[200px]
  `}
            >
              <CardContent
                className="
      flex flex-col justify-start items-start
      gap-3 md:gap-4 lg:gap-4
      p-4 sm:p-4 md:p-5 lg:p-6
      h-full
    "
              >
                {story.imagePosition === "bottom" && (
                  <>
                    

                    <div
                      className={`
            inline-flex flex-col
            h-12
            items-center justify-center
            gap-2.5
            px-3 sm:px-4 lg:px-5
            py-0
            ${story.logoBg}
            rounded-[20px_0px_20px_0px]
            sm:rounded-[25px_0px_25px_0px]
            lg:rounded-[30px_0px_30px_0px]
            self-start
          `}
                    >
                      <img
                        className={`${story.logoWidth} ${story.logoHeight}  object-contain`}
                        alt="Brand logo"
                        src={story.logoSrc}
                      />
                    </div>
                    <p
                      className={`
            text-md sm:text-base md:text-[18px] lg:text-[20px]
            font-medium
            ${story.textColor}
            leading-[1.5]
            w-full break-words
            text-left
          `}
                    >
                      {story.text}
                    </p>
                  </>
                )}

                {story.imagePosition === "top" && (
                  <>
                    <div
                      className={`
            inline-flex flex-col
            h-12
            items-center justify-center
            gap-2.5
            px-3 sm:px-4 lg:px-5
            py-0
            ${story.logoBg}
            rounded-[20px_0px_20px_0px]
            sm:rounded-[25px_0px_25px_0px]
            lg:rounded-[30px_0px_30px_0px]
            self-start
          `}
                    >
                      <img
                        className={`${story.logoWidth} ${story.logoHeight} object-cover`}
                        alt="Brand logo"
                        src={story.logoSrc}
                      />
                    </div>

                    <p
                      className={`
            text-md  md:text-[18px] lg:text-[20px]
            font-medium
            ${story.textColor}
            leading-[1.5]
            w-full break-words
            text-left
          `}
                    >
                      {story.text}
                    </p>
                  </>
                )}
              </CardContent>
            </Card>

            {story.imagePosition === "bottom" && (
              <img
                className={`w-full h-[450px] lg:h-[500px] ${story.imageRounded} object-cover`}
                alt="Success story"
                src={story.imageSrc}
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
