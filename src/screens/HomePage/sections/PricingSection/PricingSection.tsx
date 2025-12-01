"use client";

import React, { useRef, useEffect } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";

const successStories = [
  {
    imagePosition: "top",
    imageSrc: "/rectangle-1694.png",
    imageRounded: "rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#823be7]",
    cardRounded: "rounded-[16px_16px_30px_30px]",
    logoBg: "bg-[#2c0b5a]",
    logoSrc: "/image-15.png",
    logoWidth: "w-[59px]",
    logoHeight: "h-[30px]",
    text: "From spending $45k/month to $250k/month while lowering nCAC by 60-70% in 60 days.",
    textColor: "text-white",
  },
  {
    imagePosition: "bottom",
    imageSrc: "/rectangle-1694-1.png",
    imageRounded: "rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#4187fb]",
    cardRounded: "rounded-[16px_16px_30px_30px]",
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
    imageRounded: "rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#f0fb88]",
    cardRounded: "rounded-[16px_16px_30px_30px]",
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
    <section className="flex flex-col items-center justify-center gap-12 px-[100px] py-[150px] w-full" ref={ref}>
      {/* Heading */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="flex flex-col items-center justify-center gap-4 w-full"
      >
        <motion.h2
          variants={headingVariant}
          className="mt-[-1px] [font-family:'Playfair_Display',Helvetica] font-normal text-transparent text-[66px] text-center tracking-[0] leading-[72.6px]"
        >
          <span className="font-semibold italic text-[#ffdd00] leading-[72.6px]">
            Success
          </span>
          <span className="[font-family:'Outfit',Helvetica] font-bold text-white leading-[72.6px]">
            {" "}
            Stories
          </span>
        </motion.h2>
        <motion.p
          variants={headingVariant}
          className="w-[682px] font-p2 font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[length:var(--p2-font-size)] text-center tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]"
        >
          We let results speak for themselves.
        </motion.p>
      </motion.div>

      {/* Cards */}
      <div className="flex w-[1240px] items-center gap-8">
        {successStories.map((story, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            animate={controls}
            variants={cardVariant}
            className="flex flex-col items-start gap-4 flex-1"
          >
            {story.imagePosition === "top" && (
              <img
                className={`w-full h-[500px] ${story.imageRounded} object-cover`}
                alt="Success story"
                src={story.imageSrc}
              />
            )}

            <Card className={`${story.cardBg} ${story.cardRounded} border-0 w-full`}>
              <CardContent className="flex flex-col items-start gap-4 p-6">
                {story.imagePosition === "bottom" && (
                  <>
                    <p
                      className={`font-p2 font-[number:var(--p2-font-weight)] ${story.textColor} text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]`}
                    >
                      {story.text}
                    </p>
                    <div
                      className={`inline-flex flex-col h-12 items-start justify-center gap-2.5 px-5 py-0 ${story.logoBg} rounded-[30px_0px_30px_0px]`}
                    >
                      <img
                        className={`${story.logoWidth} ${story.logoHeight} object-cover`}
                        alt="Brand logo"
                        src={story.logoSrc}
                      />
                    </div>
                  </>
                )}

                {story.imagePosition === "top" && (
                  <>
                    <div
                      className={`inline-flex flex-col h-12 items-start justify-center gap-2.5 px-5 py-0 ${story.logoBg} rounded-[30px_0px_30px_0px]`}
                    >
                      <img
                        className={`${story.logoWidth} ${story.logoHeight} object-cover`}
                        alt="Brand logo"
                        src={story.logoSrc}
                      />
                    </div>
                    <p
                      className={`font-p2 font-[number:var(--p2-font-weight)] ${story.textColor} text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]`}
                    >
                      {story.text}
                    </p>
                  </>
                )}
              </CardContent>
            </Card>

            {story.imagePosition === "bottom" && (
              <img
                className={`w-full h-[500px] ${story.imageRounded} object-cover`}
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
