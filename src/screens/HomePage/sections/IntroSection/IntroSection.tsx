"use client";

import { ArrowUpRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { motion } from "framer-motion";

export const IntroSection = (): JSX.Element => {
  const topPatternImages = [
    { src: "/group-2085663232.png", left: "left-0" },
    { src: "/group-2085663233.png", left: "left-[33.37%]" },
    { src: "/group-2085663234.png", left: "left-[66.60%]" },
  ];

  const decorativeCards = [
    {
      className: "top-[295px] left-[1206px]",
      offsetX: 350,
      rotate: 30,
      opacity: 0.4,
      imageClassName:
        "top-[-31px] -left-10 w-[265px] h-[285px] rotate-[-30deg]",
      imageSrc: "/image-51-1.png",
    },
    {
      className: "top-[515px] left-[1256px]",
      offsetX: 400,
      rotate: -22,
      opacity: 1,
      imageClassName: "top-[-39px] left-[-31px] w-52 h-[274px] rotate-[22deg]",
      imageSrc: "/image-51-1.png",
    },
    {
      className: "top-[283px] left-[15px]",
      offsetX: -300,
      rotate: 45,
      opacity: 0.5,
      imageClassName: "top-[-46px] -left-7 w-[269px] h-[291px] -rotate-45",
      imageSrc: "/image-55.png",
    },
    {
      className: "top-[480px] -left-2.5",
      offsetX: -350,
      rotate: -45,
      opacity: 1,
      imageClassName: "hidden lg:block top-[-21px] left-[-7px] w-[243px] h-[291px] rotate-45",
      imageSrc: "/image-55-1.png",
    },
  ];

  // 🔥 Subtle fade-up animation
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  // 🔥 Parent stagger to reveal children one-by-one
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
      className="relative w-full h-[1024px] bg-[#0c112a] overflow-hidden"
    >
      {/* TOP OVERLAY */}
      <div className="absolute top-0 left-0 w-full h-[909px] bg-[linear-gradient(182deg,rgba(12,17,42,1)_0%,rgba(12,17,42,0)_100%)] opacity-[0.78]" />

      {/* TOP PATTERN IMAGES */}
      <div className="absolute top-0 left-0 w-[1495px] h-[313px] opacity-20">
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
        className="absolute left-[calc(50%-385px)] lg:left-[calc(50%-720px)] bottom-0 w-[1440px] h-[1024px]"
        alt="Mask group"
        src="/mask-group.png"
      />

      {/* 🔥 DECORATIVE CARDS WITH SLIDE-IN + STAGGER */}
      {decorativeCards.map((card, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: {
              x: card.offsetX,
              opacity: 0,
            },
            show: {
              x: 0,
              opacity: card.opacity,
              transition: { duration: 1.3, ease: "easeOut" },
            },
          }}
          className={`flex-col w-[216px] gap-2 p-2.5 bg-app-border rounded-xl border border-solid border-[#374467] flex items-start absolute ${card.className}`}
          style={{ rotate: card.rotate }}
        >
          <div className="relative self-stretch w-full h-[216px] bg-[#ebebeb] rounded-lg overflow-hidden">
            <img
              className={`absolute object-cover ${card.imageClassName}`}
              alt="Image"
              src={card.imageSrc}
            />
          </div>
        </motion.div>
      ))}

      {/* 🔥 CENTER CONTENT STAGGERED */}
      <motion.div
        variants={staggerParent}
        className="flex flex-col w-[1097px] items-center gap-[18px] lg:gap-[35px] absolute top-[calc(50%-368px)] left-[calc(50%-549px)]"
      >
        <motion.div variants={fadeUp}>
          <img
            className="w-[308px] h-px"
            alt="Decoration"
            src="/group-4-1.png"
          />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-transparent text-[24px] md:text-[40px] font-[Outfit] lg:text-6xl text-center leading-0 lg:leading-[60px]"
        >
          <span className="font-bold text-[#dfe5f9b2] tracking-[-1.08px] leading-0 lg:leading-[72px]">
            Full-Stack Growth Partner
          </span>
          <span className="font-bold text-[#dfe5f9] tracking-[-1.08px] leading-0 lg:leading-[72px]">
            {" "}
            for <br /> eCom & DTC Brands, Helping <br />
          </span>
          <span className="font-semibold italic text-[#ffdd00] text-[24px] md:text-[40px] lg:text-[70px]">
            scale
          </span>
          <span className="font-semibold italic text-[#dfe5f9] text-[24px] lg:text-[70px]">
            {" "}
            to 8
          </span>
          <span className="font-bold italic text-[#dfe5f9] text-xl">–</span>
          <span className="font-semibold italic text-[#dfe5f9] text-[24px] lg:text-[70px]">
            9 figures
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-dart-contente0e6fa font-[Outfit] text-[16px] md:text-[20px] lg:text-xl text-center w-[330px] md:w-[700px] lg:w-full px-4 lg:px-0  leading-[33px]"
        >
          Paid ads, scroll-stopping creatives, email, landing pages, and proven
          strategy <br />
          E-commerce growth delivered through clean, efficient, high-performing
          processes
        </motion.p>

        <motion.div variants={fadeUp}>
          <Button className=" font-[Outfit] w-[223px] h-[50px] bg-e-9c-9-8e rounded-lg shadow-[4px_4px_0px_#ffffff] hover:bg-e-9c-9-8e/90">
            <span className="font-medium text-black text-lg tracking-[-0.90px]">
              Scale Up Call
            </span>
            <ArrowUpRightIcon className="w-5 h-5 ml-3" />
          </Button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
