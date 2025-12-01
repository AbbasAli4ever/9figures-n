import React, { useRef } from "react";
import { Button } from "../../components/ui/button";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { IntroSection } from "./sections/IntroSection";
import { NavigationSection } from "./sections/NavigationSection";
import { PricingSection } from "./sections/PricingSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { motion, useInView } from "framer-motion";


const navigationLinks = [
  { label: "Home", href: "#" },
  {
    label: "Best Sellers",
    href: "https://kandyforscale.com/collections/best-sellers",
  },
  { label: "Done for you", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Creative Portfolio", href: "#" },
];
 
export const HomePage = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);

  // Check if the element is in view
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div className="bg-[#0c112a] overflow-hidden w-full flex items-center justify-center relative">
      <div className="absolute top-[9594px] left-[-415px] w-[2320px] h-[1378px] rounded-[1160px/689px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)]" />

      <div className="absolute top-[9824px] left-[136px] w-[1200px] h-[197px] rounded-[600px/98.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50" />

      <div className="absolute top-[7755px] left-[-415px] w-[2320px] h-[1378px] rounded-[1160px/689px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)] opacity-50" />

      <div className="absolute top-[6666px] left-[683px] w-[888px] h-[1578px] rounded-[444px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)]" />

      <div className="absolute top-[5787px] left-[-290px] w-[888px] h-[1578px] rounded-[444px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)]" />

      <div className="absolute top-[4369px] left-[-415px] w-[2320px] h-[707px] rounded-[1160px/353.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)]" />

      <div className="absolute top-[5103px] left-[935px] w-[780px] h-[773px] rounded-[390px/386.5px] rotate-90 shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50" />

      <div className="absolute top-[2011px] left-[928px] w-[1051px] h-[1199px] rounded-[525.5px/599.5px] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56]" />

      <div className="absolute top-[2195px] left-[-473px] w-[825px] h-[950px] rounded-[412.5px/475px] shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-40" />

      <div className="top-[2979px] left-[-204px] absolute w-[780px] h-[773px] rounded-[390px/386.5px] rotate-90 shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50" />

      <div className="absolute top-[-289px] left-[-225px] w-[280px] h-[1609px] rounded-[140px/804.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)]" />

      <div className="absolute top-[3944px] left-[calc(50.00%_-_1101px)] w-[2202px] h-[150px] bg-[#0c112a] rounded-[1101px/75px]" />

      <div className="absolute top-[-368px] left-[1315px] w-[408px] h-[1526px] rounded-[204px/763px] blur-[165.01px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,0.7)_0%,rgba(33,101,191,0)_100%)]" />

      <div className="absolute top-[2818px] left-[1012px] w-[615px] h-[665px] rounded-[307.31px/332.56px] rotate-[30deg] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-30" />

      <header className="flex w-[1240px] items-center justify-between absolute top-12 left-[calc(50.00%_-_620px)] z-10">
        <img className="w-[156px] h-9" alt="Group" src="/group-4-1-3.png" />

        <nav className="inline-flex items-center gap-8 p-2">
          {navigationLinks.map((link, index) =>
            link.href.startsWith("http") ? (
              <a
                key={index}
                className="w-fit [font-family:'Satoshi-Regular',Helvetica] font-normal text-dart-contente0e6fa text-lg tracking-[0] leading-[normal]"
                href={link.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ) : (
              <div
                key={index}
                className="w-fit [font-family:'Satoshi-Regular',Helvetica] font-normal text-dart-contente0e6fa text-lg tracking-[0] leading-[normal] cursor-pointer"
              >
                {link.label}
              </div>
            ),
          )}
        </nav>

        <Button
          variant="outline"
          className="h-[46px] px-8 py-5 rounded-[32px] border border-solid border-[#dfe5f9] bg-transparent hover:bg-transparent"
        >
          <span className="[font-family:'Outfit',Helvetica] font-semibold text-dart-contente0e6fa text-lg tracking-[0] leading-[normal]">
            Contact Us
          </span>
        </Button>
      </header>

      <main className="flex flex-col w-[1440px] items-start relative">
        <IntroSection />

        <section className="flex flex-col items-center justify-center gap-12 px-14 relative self-stretch w-full bg-[linear-gradient(180deg,rgba(2,22,57,1)_0%,rgba(22,73,123,1)_50%,rgba(15,34,70,1)_91%,rgba(14,28,59,1)_94%,rgba(12,17,42,1)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]">
          <img
            className="absolute top-[131px] right-[-49px] w-[269px] h-[327px]"
            alt="Element illustration blue"
            src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap.png"
          />

          <div className="relative w-9 h-9 bg-[#454549] rounded-[18px]">
            <div className="absolute w-[77.78%] h-[77.78%] top-[11.11%] left-[11.11%] bg-app-border rounded-[14px]" />
            <div className="absolute w-[55.56%] h-[55.56%] top-[22.22%] left-[22.22%] bg-x-5e-6277 rounded-[10px]" />
          </div>

          <div className="relative self-stretch w-full h-[73px]" />
          {/* WRAPPER TO ENABLE STAGGER ON SCROLL */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }} // triggers on scroll
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.25, // delay between each child animation
                },
              },
            }}
          >
            {/* SCROLL SLIDE-UP HEADING */}
            <motion.h1
              className="font-bold text-[#dfe5f9] text-[66px] text-center mb-[50px]"
              variants={{
                hidden: { y: 60, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
            >
              Join Brands That{" "}
              <span className="text-[#FFDD00] italic font-playfair">Grow</span>
            </motion.h1>

            {/* SCROLL ZOOM-IN IMAGE */}
            <motion.img
              src="/frame-2147224574.svg"
              alt="Frame"
              className="relative self-stretch w-full flex-[0_0_auto]"
              variants={{
                hidden: { scale: 0.85, opacity: 0 },
                show: { scale: 1, opacity: 1 },
              }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
              }}
            />
          </motion.div>


          <img
            className="absolute top-[755px] left-[-1.125rem] w-[201px] h-[244px]"
            alt="3d illustration"
            src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap-1.png"
          />
        </section>

        <FeaturesSection />

        <div className="relative self-stretch w-full h-[150px]" />

        <GallerySection />

        <div className="relative self-stretch w-full h-[150px]" />

        <HeroSection />

        <NavigationSection />

        <PricingSection />

        <ServicesSection />

        <TestimonialsSection />

        <CallToActionSection />

        <FooterSection />
      </main>

      {/* <div className="flex flex-col w-[672px] items-center gap-4 absolute top-[2832px] left-96"> */}
        <motion.div
       ref={ref}
      className="flex flex-col w-[672px] items-center gap-4 absolute top-[2832px] xl:left-96 2xl:left-[56rem] xl:mb-[100px] 2xl:mb-[50px]"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <motion.h2
        className="self-stretch [font-family:'Outfit',Helvetica] font-normal text-transparent text-[33px] text-center tracking-[0] leading-[33px]"
        initial={{ y: 60, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <span className="font-bold text-white leading-[0.1px]">Full </span>
        <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#ffdd00] leading-[36.3px]">
          Circle
        </span>
        <span className="font-bold text-white leading-[0.1px]">
          {" "}
          Performance
        </span>
      </motion.h2>

      <motion.p
        className="self-stretch font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[length:var(--p2-font-size)] text-center leading-[var(--p2-line-height)] font-p2 tracking-[var(--p2-letter-spacing)] [font-style:var(--p2-font-style)]"
        initial={{ y: 40, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
      >
        From creatives to emails.
      </motion.p>
    </motion.div>
      {/* </div> */}
    </div>
  );
};
