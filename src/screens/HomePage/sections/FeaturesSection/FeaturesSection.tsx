"use client";

import React, { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useInView } from "framer-motion";
import NumberFlow from "@number-flow/react";

const counterData = [
  {
    values: [7485743, 7847878, 3748384, 6736983, 8437632],
    description: "Revenue Generated For\nclients Since 2023",
  },
  {
    values: [6374373, 8374898, 6736487, 4363564, 7467334],
    description: "Record Revenue\nfrom A Single Creative",
  },
  {
    values: [4676365, 9348734, 1378745, 6372673, 9378466],
    description: "Creatives Produced\nsince 2023",
  },
];

export const FeaturesSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [currentValues, setCurrentValues] = useState(
    counterData.map((counter) => counter.values[0])
  );

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setCurrentValues((prev) =>
        prev.map((_, index) => {
          const values = counterData[index].values;
          const currentIdx = values.indexOf(prev[index]);
          const nextIdx = (currentIdx + 1) % values.length;
          return values[nextIdx];
        })
      );
    }, 3000); // Change values every 3 seconds

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="flex flex-col items-center gap-4 sm:gap-14  pb-[20px] lg:py-[150px] w-full px-6">
      

<div className="absolute hidden sm:block -right-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>

  {/* Right gradient */}
  <div className="absolute hidden sm:black  -left-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>
      {/* Smooth Text Animation */}
      <motion.div
        className="flex flex-col items-center justify-center gap-4 w-full"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.h1
          className="font-normal text-[#dfe5f9] text-[24px] lg:text-[44px] text-center [font-family:'Outfit',Helvetica] leading-[25px] sm:leading-0 lg:leading-[60px]"
          initial={{ y: 60, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          We Exist to Make.<br />
          <span className="text-[#dfe5f9] font-medium text-[24px] lg:text-[66px]  font-[Outfit]">Your Metrics<span className="text-[#FFDD00] font-normal text-[24px] lg:text-[66px] italic font-[Playfair]">Vroom</span> </span>
        </motion.h1>

        <motion.p
          className="max-w-[314px] lg:max-w-[682px] text-[10px] sm:text-[14px] lg:font-[20px]  text-[#fffefe99] text-center tracking-0 sm:tracking-[1.5px] leading-0 lg:leading-[1.5rem]"
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          Everything else is pretty much background noise
        </motion.p>
      </motion.div>

      {/* Counter Cards */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3 sm:gap-8 w-full lg:w-auto">
        {counterData.map((counter, counterIndex) => (
          <Card
            key={counterIndex}
            className="w-[90vw] sm:w-[392px] lg:w-[350px] rounded-[30px] shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)] border-0"
          >
            <CardContent className="flex flex-col items-start gap-2 p-4 lg:p-8">
              <div className="flex items-center w-full justify-start text-start">
                

                <div className="min-w-[200px] lg:min-w-[250px]">
                  <NumberFlow
                  prefix="$"
                    value={currentValues[counterIndex]}
                    format={{
                      notation: "standard",
                      useGrouping: false,
                    }}
                    className="[font-family:'Unbounded',Helvetica] font-medium text-yellow-400 text-[40px] lg:text-[44px] tabular-nums"
                    transformTiming={{
                      duration: 800,
                      easing: "ease-out",
                    }}
                  />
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
