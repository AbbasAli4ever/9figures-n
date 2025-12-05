"use client";

import { ArrowUpRightIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export const IntroSection = (): JSX.Element => {
  const [introDone, setIntroDone] = useState(false);

  const topPatternImages = [
    { src: "/group-2085663232.png", left: "left-0" },
    { src: "/group-2085663233.png", left: "left-[33.37%]" },
    { src: "/group-2085663234.png", left: "left-[66.60%]" },
  ];

  const decorativeCardsLeft = [
    {
      className:
        "top-[20%] md:top-[25%] w-full lg:top-[28%] left-[2%] sm:left-[3%] md:left-[5%] lg:left-[1%]",
      offsetX: -300,
      rotate: 45,
      opacity: 0.5,
      imageClassName: "top-[-46px] -left-7 w-full  h-[285px] -rotate-45",
      imageSrc: "/cardl1.png",
    },
    {
      className:
        "top-[45%] md:top-[48%] lg:top-[47%] left-[1%] sm:left-[2%] md:left-[4%] lg:-left-[0.5%]",
      offsetX: -350,
      rotate: -45,
      opacity: 1,
      imageClassName: "top-[-21px] left-[-7px] w-full h-[291px] rotate-45",
      imageSrc: "/cardl2.png",
    },
  ];

  const decorativeCardsRight = [
    {
      className:
        "top-[20%] md:top-[25%] lg:top-[29%] right-[2%] sm:right-[3%] md:right-[5%] lg:right-[1%]",
      offsetX: 350,
      rotate: 30,
      opacity: 0.4,
      imageClassName: "top-[-31px] -left-10 w-full h-[285px] rotate-[-30deg]",
      imageSrc: "/cardr1.png ",
    },
    {
      className:
        "top-[45%] md:top-[48%] lg:top-[50%] right-[1%] sm:right-[2%] md:right-[4%] lg:right-[0.5%]",
      offsetX: 400,
      rotate: -22,
      opacity: 1,
      imageClassName:
        "top-[-39px] left-[-31px] w-full h-[274px] rotate-[22deg]",
      imageSrc: "/cardr2.png",
    },
  ];

  // Fade + Move Up animation
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  const staggerParent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={staggerParent}
      className="relative w-full h-[824px] bg-[#0c112a] overflow-hidden"
    >
      {/* ====================================================== */}
      {/* 🔥 INTRO SPLASH – ONLY SHOWS LOGO FOR 1 SECOND */}
      {/* ====================================================== */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: -20 }} // 👈 Slightly above center
            exit={{ opacity: 0, y: -120 }} // 👈 Fade up and disappear
            transition={{ duration: 1 }}
            onAnimationComplete={() => {
              setTimeout(() => setIntroDone(true), 800);
            }}
            className="absolute inset-0 flex justify-center items-center z-[300]"
            style={{ backgroundColor: "#0c112a" }}
          >
            <motion.img
              src="/9figures.png"
              alt="Intro Logo"
              className="w-[300px] md:w-[450px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -80, scale: 1.1 }} // 👈 Fade + move up smoothly
              transition={{ duration: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================== */}
      {/* 🔥 MAIN CONTENT — HIDES UNTIL INTRO DONE */}
      {/* ====================================================== */}

      {introDone && (
        <>
          {/* TOP OVERLAY */}
          <div className="absolute top-0 left-0 w-full h-[909px] bg-[linear-gradient(182deg,rgba(12,17,42,1)_0%,rgba(12,17,42,0)_100%)] opacity-[0.78]" />

          {/* TOP PATTERN IMAGES */}
          <div className="absolute top-0 left-0 w-full h-[313px] opacity-20">
            {topPatternImages.map((image, index) => (
              <img
                key={index}
                className={`absolute w-[33.40%] h-[100%] top-0 ${image.left}`}
                alt="Group"
                src={image.src}
              />
            ))}
          </div>

          {/* BACKGROUND MASK */}
          <img
            className="absolute bottom-0 w-full h-[1024px]"
            alt="Mask group"
            src="/mask-group.png"
          />

          {/* LEFT DECORATIVE CARDS */}
          {decorativeCardsLeft.map((card, index) => (
            <motion.div
              key={`left-${index}`}
              initial={{ x: card.offsetX, opacity: 0 }}
              animate={{ x: 0, opacity: card.opacity }}
              transition={{ duration: 1.3, ease: "easeOut" }}
              className={`flex-col w-[120px] sm:w-[150px] md:w-[180px] lg:w-[216px] gap-2 p-2.5 flex items-start absolute ${card.className}`}
              style={{ rotate: card.rotate }}
            >
              <div className="relative self-stretch w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[216px] rounded-lg overflow-hidden">
                <img
                  className={`absolute object-cover ${card.imageClassName}`}
                  src={card.imageSrc}
                  alt="Decor Left"
                />
              </div>
            </motion.div>
          ))}

          {/* RIGHT DECORATIVE CARDS */}
          {decorativeCardsRight.map((card, index) => (
            <motion.div
              key={`right-${index}`}
              initial={{ x: card.offsetX, opacity: 0 }}
              animate={{ x: 0, opacity: card.opacity }}
              transition={{ duration: 1.3, ease: "easeOut" }}
              className={`flex-col w-[120px] sm:w-[150px] md:w-[180px] lg:w-[216px] gap-2 p-2.5 flex items-start absolute ${card.className}`}
              style={{ rotate: card.rotate }}
            >
              <div className="relative self-stretch w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[216px] rounded-lg overflow-hidden">
                <img
                  className={`absolute object-cover ${card.imageClassName}`}
                  src={card.imageSrc}
                  alt="Decor Right"
                />
              </div>
            </motion.div>
          ))}

          {/* ====================================================== */}
          {/* 🔥 CENTER MAIN CONTENT (AFTER INTRO SPLASH) */}
          {/* ====================================================== */}
          <motion.div
            variants={staggerParent}
            className="flex flex-col w-[1097px] items-center gap-[18px] lg:gap-[35px] absolute xl:mt-[8%] 2xl:mt-[4%] left-[calc(50%-549px)]"
          >
            {/* Inline Logo Inside Main Section */}
            {/* <motion.img
              variants={fadeUp}
              src="/9figures.png"
              alt="9 Figures Logo"
              className="w-[420px] md:w-[760px] lg:w-[340px] h-auto mb-4"
            /> */}

            {/* Decoration Line */}
            <motion.div variants={fadeUp}>
              <img
                className="w-[308px] h-px"
                alt="Decoration"
                src="/group-4-1.png"
              />
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-transparent text-[24px] md:text-[40px] font-[Outfit] lg:text-6xl text-center leading-0 lg:leading-[60px]"
            >
              <span className="font-bold text-[#dfe5f9b2] tracking-[-1.08px]">
                Full-Stack Growth Partner
              </span>
              <span className="font-bold text-[#dfe5f9] tracking-[-1.08px]">
                {" "}
                for <br /> eCom & DTC Brands, Helping <br />
              </span>
              <span className=" font-[Playfair] font-semibold italic text-[#ffdd00] text-[24px] md:text-[40px] lg:text-[70px]">
                scale
              </span>
              <span className="font-normal font-[Playfair] italic  text-[#dfe5f9] text-[24px] lg:text-[70px]">
                {" "}
                to 8
              </span>
              <span className="font-normal italic font-[Playfair] text-[#dfe5f9] text-xl">–</span>
              <span className="font-normal italic text-[#dfe5f9] font-[Playfair] text-[24px] lg:text-[70px]">
                9 figures
              </span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              variants={fadeUp}
              className="text-dart-contente0e6fa font-[Outfit] text-[16px] md:text-[20px] lg:text-xl text-center w-[330px] md:w-[700px] lg:w-full px-4 lg:px-0 leading-[33px]"
            >
              Paid ads, scroll-stopping creatives, email, landing pages, and
              proven strategy <br />
              E-commerce growth delivered through clean, efficient,and
              high-performing processes
            </motion.p>

            {/* Button */}
            <motion.div variants={fadeUp}>
              <Button className="font-[Outfit] w-[223px] h-[50px] bg-e-9c-9-8e rounded-lg shadow-[4px_4px_0px_#ffffff] hover:bg-e-9c-9-8e/90">
                <span className="font-medium text-black text-lg tracking-[-0.90px]">
                  Scale Up Call
                </span>
                <ArrowUpRightIcon className="w-5 h-5 ml-3 text-black" />
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}
    </motion.section>
  );
};
