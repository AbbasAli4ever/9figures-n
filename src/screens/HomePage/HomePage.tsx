import React, { useRef, useState } from "react";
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
import { CardGrid } from "./sections/card-grid";


const navigationLinks = [
  { label: "Home", href: "#" },
  {
    label: "Best Sellers",
    href: "#",
  },
  { label: "Done for you", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Creative Portfolio", href: "#" },
];

export const HomePage = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Manage menu toggle state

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

      <header className="flex w-full max-w-[1240px] items-center justify-between absolute top-12 left-[calc(50.00%_-_169px)] md:left-[calc(50.00%_-_374px)]   lg:left-[calc(50.00%_-_510px)] xl:left-[calc(50.00%_-_600px)] z-10 pr-14 pl-6 md:px-10 lg:px-4">
        <img
          className="w-[140px] h-auto"
          alt="Group"
          src="/group-4-1-3.png"
        />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigationLinks.map((link, index) =>
            link.href.startsWith("http") ? (
              <a
                key={index}
                className="font-normal text-dart-contente0e6fa text-lg"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <div
                key={index}
                className="font-normal text-dart-contente0e6fa lg:[20px] xl:text-lg cursor-pointer"
              >
                {link.label}
              </div>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <Button
          variant="outline"
          className="hidden lg:flex h-[46px] px-8 py-5 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-transparent"
        >
          <span className="font-semibold text-dart-contente0e6fa text-lg">
            Contact Us
          </span>
        </Button>

        {/* Mobile Hamburger */}
        <button
          className="flex lg:hidden text-white text-3xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* MOBILE DROPDOWN — RIGHT SIDE PANEL */}
      {isMenuOpen && (
        <div className="lg:hidden fixed top-[72px] right-0 w-[70%] h-auto bg-[#0c112a] shadow-xl p-6 z-40 rounded-l-xl border-l border-[#1c274a]">
          <nav className="flex flex-col items-start gap-6">
            {navigationLinks.map((link, index) =>
              link.href.startsWith("http") ? (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-lg"
                >
                  {link.label}
                </a>
              ) : (
                <div key={index} className="text-white text-lg cursor-pointer">
                  {link.label}
                </div>
              )
            )}

            <Button
              variant="outline"
              className="mt-4 h-[46px] px-6 py-4 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-transparent w-full"
            >
              <span className="font-semibold text-dart-contente0e6fa text-base">
                Contact Us
              </span>
            </Button>
          </nav>
        </div>
      )}

      <main className="flex flex-col w-[1440px] items-start relative">
        <IntroSection />

        <section className="flex flex-col items-center justify-center gap-12 lg:px-14 relative self-stretch w-full bg-[linear-gradient(180deg,rgba(2,22,57,1)_0%,rgba(22,73,123,1)_50%,rgba(15,34,70,1)_91%,rgba(14,28,59,1)_94%,rgba(12,17,42,1)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]">
          <img
            className="absolute bottom-[-39px] right-[395px] md:bottom-[-39px] md:right-[559px]  lg:top-[160px] lg:right-[122px] xl:right-[1px] w-[80px] h-[100px] lg:w-[269px] lg:h-[327px]"
            alt="Element illustration blue"
            src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap.png"
          />

          <div className="relative w-9 h-9 bg-[#454549] rounded-[18px]">
            <div className="absolute w-[77.78%] h-[77.78%] top-[11.11%] left-[11.11%] bg-app-border rounded-[14px]" />
            <div className="absolute w-[55.56%] h-[55.56%] top-[22.22%] left-[22.22%] bg-x-5e-6277 rounded-[10px]" />
          </div>

          <div className="relative self-stretch w-full h-[73px] px-20" />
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
              className="font-bold text-[#dfe5f9] text-[24px] lg:text-[66px] text-center mb-[50px]"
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
            <CardGrid />
            
          </motion.div>


        <img
  className="
    absolute
    w-[80px] h-[100px] 
    top-[227px] right-[136px]
    md:top-[227px] md:right-[151px]
    md:w-[100px] md:h-[120px]
    lg:w-[269px] lg:h-[327px]
    xl:w-[269px] xl:h-[327px]
    lg:top-[1099px] lg:right-[856px]
    xl:top-[743px] xl:right-[1183px]
  "
  src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap-1.png"
  alt="3d illustration"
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
      {/* <motion.div
        ref={ref}
        className="flex flex-col w-[672px] items-center gap-4 absolute top-[1000px] xl:left-96 2xl:left-[56rem] "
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
      </motion.div> */}
      {/* </div> */}
    </div>
  );
};
