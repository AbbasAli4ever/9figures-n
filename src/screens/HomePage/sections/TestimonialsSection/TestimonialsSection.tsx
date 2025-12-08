import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";

const testimonialCards = [
  {
    icon: "/spend.svg",
    title: "People who've spent $700k/\nday on Meta",
    description:
      "Unlike other agencies, we build our own ecom brands, which lets us have unique ideations and economics that attract A class talent",
  },
  {
    icon: "/growth.svg",
    title: "Constant growth\nby team.",
    description:
      "Constant growth by team. We've built our own courses for new staff members, and fund consulting sessions.",
  },
  {
    icon: "/full-stack.svg",
    title: "Full-stack\nmarketing team.",
    description:
      "Creatives, CRO, media buying, email marketing, strategy, UGC creation under one roof - all the dots connected so you don't have to.",
  },
  {
    icon: "/cmo.svg",
    title: "CMOs who are your personal problem solvers",
    description:
      "Your dedicated CMO who's driven by problem solving. While connecting the dots between departments.",
  },
  {
    icon: "/pool.svg",
    title: "Pools of data.\nThat never lies.",
    description:
      "Broad portfolio of clients allows us to spot industry patterns and collect huge amounts of data points.",
  },
  {
    icon: "/exp.svg",
    title: "Experience from building and scaling brands.",
    description:
      "Unlike 99.99% of agencies we put our money where our mouth is. We've launched and build 5+ of our own brands.",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) controls.start({ opacity: 1, y: 0 });
    else controls.start({ opacity: 0, y: 20 });
  }, [isInView, controls]);

  return (
    <section className="flex flex-col w-full relative z-10 items-center gap-4 sm:gap-12 px-0 py-0 sm:py-[60px] lg:py-[150px]">
       <div
          className="absolute block sm:hidden right-[100px] bottom-[100px] rotate-45 h-[1000px] w-[400px] blur-[200px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
        ></div>
      {/* <div className="w-full max-w-[962px] h-[149px]" /> */}
      <div
        ref={ref}
        className="flex flex-col w-[300px] lg:w-full max-w-[926px] items-center justify-center gap-4 relative text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          transition={{ duration: 0.8 }}
          className=" text-[24px] lg:text-[66px] font-bold text-[#c4c7d9] leading-[25px] sm:leading-0 lg:leading-[72.6px] font-[Outfit]"
        >
          Why&nbsp;
          <span className=" italic font-normal text-[#ffdd00] font-[Playfair] ">
            9Figures
          </span>
          &nbsp;Would Be the
          <span className="font-semibold  text-[#c4c7d9]"> Perfect Fit</span>
        </motion.h1>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 px-4 sm:px-[100px] py-0 w-full max-w-[1296px]">
        <div className="grid grid-col-1 lg:grid-col-1 xl:grid-cols-3 gap-4 sm:gap-8 w-full sm:w-[344px]  xl:w-full">
          {testimonialCards.map((card, index) => {
            // Determine position in 3-column grid
            const column = index % 3;

            // Animation directions
            const variants = {
              hidden: {
                opacity: 0,
                y: 20,
                x: column === 0 ? -40 : column === 2 ? 40 : 0, // left / right / center
              },
              visible: {
                opacity: 1,
                y: 0,
                x: 0,
                transition: {
                  duration: 0.7,
                  ease: "easeOut",
                },
              },
            };

            return (
              <motion.div
                key={index}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                <Card
                  className="bg-[#E0E6FA]/10 w-full sm:w-[344px] lg:w-full rounded-[30px] shadow-[-10px_2px_21px_#00000012,-38px_6px_39px_#0000000f,-86px_14px_52px_#0000000a,-153px_24px_62px_#00000003,-238px_38px_68px_transparent] backdrop-blur-[11px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(11px)_brightness(100%)] border-0"
                >                  <CardContent className="flex flex-col items-start gap-6 pt-6 px-6 pb-12 sm:pb-6">
                    <img className="w-10 h-10" alt={card.title} src={card.icon} />

                    <div className="flex flex-col gap-4 w-full">
                      <h4 className="font-h4-CARD font-medium  text-dart-contente0e6fa text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)] whitespace-pre-line">
                        {card.title}
                      </h4>

                      <p className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contentc5c8da text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                        {card.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
