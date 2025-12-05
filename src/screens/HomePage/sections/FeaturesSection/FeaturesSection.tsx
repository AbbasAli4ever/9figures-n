"use client";

import React, { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useInView } from "framer-motion";

const counterDigits = [
  {
    digits: ["123456789", "45678", "567", "45678", "0123456789", "123456789", "0123456789"],
    description: "Revenue Generated For\nclients Since 2023",
  },
  {
    digits: ["0123456789", "123456789", "567", "45678", "123456789", "45678", "0123456789"],
    description: "Record Revenue\nfrom A Single Creative",
  },
  {
    digits: ["123456789", "45678", "45678", "567", "123456789", "0123456789", "0123456789"],
    description: "Creatives Produced\nsince 2023",
  },
];

const digitHeight = 52; // height of one number

export const FeaturesSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // track current index per digit for smooth rolling
  const [currentIndices, setCurrentIndices] = useState(
    counterDigits.map((c) => c.digits.map(() => 0))
  );

  useEffect(() => {
    if (!isInView) return;

    const intervals: number[] = [];

    counterDigits.forEach((counter, i) => {
      counter.digits.forEach((digitString, j) => {
        const digitValues = digitString.split("");
        let index = 0;

        const interval = window.setInterval(() => {
          setCurrentIndices((prev) => {
            const copy = [...prev];
            copy[i][j] = index % digitValues.length; // loop continuously
            return copy;
          });
          index++;
        }, 150 + j * 50); // stagger speed per digit

        intervals.push(interval);
      });
    });

    return () => intervals.forEach(clearInterval);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="flex flex-col items-center gap-14  py-[20px] lg:py-[150px] w-full px-6">
      

<div className="absolute  -right-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>

  {/* Right gradient */}
  <div className="absolute  -left-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>
      {/* Smooth Text Animation */}
      <motion.div
        className="flex flex-col items-center justify-center gap-4 w-full"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.h1
          className="font-normal text-[#dfe5f9] text-[24px] lg:text-[44px] text-center [font-family:'Outfit',Helvetica] leading-0 lg:leading-[60px]"
          initial={{ y: 60, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          We Exist to Make.<br />
          <span className="text-[#dfe5f9] font-medium text-[24px] lg:text-[66px]  font-[Outfit]">Your Metrics<span className="text-[#FFDD00] font-normal text-[24px] lg:text-[66px] italic font-[Playfair]">Vroom</span> </span>
        </motion.h1>

        <motion.p
          className="max-w-[314px] lg:max-w-[682px] text-[14px] lg:font-[20px]  text-[#fffefe99] text-center tracking-[1.5px] leading-0 lg:leading-[1.5rem]"
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          Everything else is pretty much background noise
        </motion.p>
      </motion.div>

      {/* Counter Cards */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 w-[392px] ">
        {counterDigits.map((counter, counterIndex) => (
          <Card
            key={counterIndex}
            className="flex-1 rounded-[30px] shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)] border-0"
          >
            <CardContent className="flex flex-col items-start gap-2 p-4 lg:p-8">
              <div className="inline-flex items-center">
                <div className="mt-[-1px] [font-family:'Unbounded',Helvetica] font-medium text-yellow-400 text-[25px] lg:text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                  $
                </div>

                <div className="inline-flex items-center gap-1">
                  {counter.digits.map((digitString, digitIndex) => {
                    const digitValues = digitString.split("");
                    const currentIndex = currentIndices[counterIndex][digitIndex];
                    return (
                      <div key={digitIndex} className="w-9 h-[52px] overflow-hidden relative">
                        <motion.div
                          animate={{ y: -currentIndex * digitHeight }}
                          transition={{ duration: 0.15, ease: "linear" }}
                          className="flex flex-col absolute top-0 w-9"
                        >
                          {digitValues.map((val, idx) => (
                            <div
                              key={idx}
                              className="w-9 h-[52px] flex items-center justify-center [font-family:'Unbounded',Helvetica] font-medium text-yellow-400 text-[25px] lg:text-[44px]"
                            >
                              {val}
                            </div>
                          ))}
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-[16px] lg:text-base tracking-[0] leading-[19.2px] whitespace-pre-line">
                {counter.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
