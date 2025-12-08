import React, { useRef, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { motion, useAnimation, useInView } from "framer-motion";

export const CallToActionSection = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  const buttonVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      className="flex flex-col w-full items-center gap-12   px-4 lg:px-[100px] py-[50px] sm:py-[150px] relative"
      style={{
        background: `url('/ellipse-1.png') center/cover no-repeat, linear-gradient(to bottom, transparent 80%, rgba(121, 81, 228, 0.8) 140%)`,
        backgroundSize: 'cover',  // Ensure the image covers the section
        backgroundPosition: 'center',  // Center the image
        backgroundRepeat: 'no-repeat',  // Prevent the image from repeating
      }}
    >
      <div
        className="flex flex-col max-w-[1440px] justify-center mx-auto items-center px-[0px]  lg:px-[203px] py-8 sm:py-16 relative self-stretch w-full sm:w-[330px] md:w-[600px] lg:w-full bg-headings rounded-[10px] sm:rounded-[32px] overflow-hidden border-[1px] border-[#545454] sm:border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[10px] sm:before:rounded-[32px] before:[background:linear-gradient(160deg,rgba(153,153,153,0)_50%,rgba(153,153,153,0)_100%),url('/path/to/your/ellipse-1.png')] sm:before:[background:linear-gradient(160deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%),url('/path/to/your/ellipse-1.png')] before:[background-size:cover] before:[background-position:center] before:[background-repeat:no-repeat] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
      >        <div className="absolute top-[533px] left-[calc(50%_-_720px)] w-[1440px] h-[1457px]">
          <div className="absolute top-0 left-[calc(50%_-_720px)] w-[1440px] h-[1457px] flex justify-center opacity-20">
            <img
              className="mt-[-16.9px] w-[1240px] h-[25.57px]"
              alt="Background pattern"
              src="/1.svg"
            />
          </div>

          <div className="absolute top-14 left-[calc(50%_-_510px)] w-[1019px] h-[1019px] opacity-20 bg-[url(/2.svg)] bg-[100%_100%]" />
        </div>

        <div className="flex flex-col w-[611px] items-center justify-center gap-4 lg:gap-4 relative z-10">
          <div className="flex flex-col items-center justify-center gap-4 lg:gap-6 relative self-stretch w-full">
            <h2 className=" w-[300px] lg:w-[612px] mt-[-1px] ml-[-0.5px] mr-[-0.5px] [font-family:'Outfit',Helvetica] font-bold text-dart-contente0e6fa text-[20px] lg:text-[66px] text-center tracking-[-0.66px] leading-0 lg:leading-[72.6px]">
              <span className="text-[#dfe5f9] tracking-[-0.44px]">
                Ready to Build a <br className="block sm:hidden"/>{" "}
              </span>
              <span className="text-[#ffdd00] tracking-[-0.44px]">
                Nine-Figure
              </span>
              <span className="text-[#dfe5f9] tracking-[-0.44px]"> Brand?</span>
            </h2>

            <p className="self-stretch [font-family:'Outfit',Helvetica] font-normal text-dart-contentc5c8da text-[16px] lg:text-xl text-center tracking-[-1.00px] leading-[29.8px]">
              Stop scaling with fragmented services.
              <br /> Start scaling with one unified growth engine.
            </p>
          </div>

          {/* Animated Buttons */}
          <motion.div
            ref={ref}
            className="flex flex-col lg:flex-row gap-4 mt-8"
            initial="hidden"
            animate={controls}
            variants={buttonVariants}
          >
            <Button
              variant="outline"
              className="px-8 py-5 rounded-[32px] border border-solid bg-[#FFDD00] border-[#dfe5f9] inline-flex items-center gap-2 w-[289px] h-[60px]"
            >
              <span className="[font-family:'Outfit',Helvetica] font-medium text-[18px] tracking-[0] leading-[normal]">
                Book Your Growth Call
              </span>
              <img src="/icon.png" className="w-5 h-5 text-black relative top-0 transition-all duration-300 ease-out group-hover:-top-1" />
            </Button>

            <Button
              variant="outline"
              className="px-8 py-5 rounded-[32px] border border-solid border-[#dfe5f9] bg-[#060629] w-[289px] h-[60px]"
            >
              <span className="[font-family:'Outfit',Helvetica] font-medium text-[18px] text-white tracking-[0] leading-[normal]">
                See Case Studies
              </span>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
