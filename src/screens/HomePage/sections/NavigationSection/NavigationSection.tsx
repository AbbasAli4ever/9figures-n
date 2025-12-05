import { ArrowUpRightIcon } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";

const numberScrollData1 = ["1", "2", "3", "4", "56", "7", "8", "9"];
const numberScrollData2 = ["4", "56", "7", "8"];
const numberScrollData3 = ["56", "7"];
const numberScrollData4 = ["4", "56", "7", "8"];
const numberScrollData5 = ["0", "1", "2", "3", "4", "56", "7", "8", "9"];

export const NavigationSection = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) controls.start({ opacity: 1, y: 0 });
    else controls.start({ opacity: 0, y: 20 });
  }, [isInView, controls]);
  return (
    <section className="flex flex-col items-center justify-center gap-4 lg:gap-12 px-[100px] py-[150px] w-full">
       
      <div className="flex flex-col w-full max-w-[960px] text-center items-center gap-8 " ref={ref}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          transition={{ duration: 0.8 }}
          className="text-[22px] md:text-[40px] lg:text-[66px] font-bold text-[#c4c7d9] leading-0 lg:leading-[72.6px] font-[Outfit]  "
        >
          Having a Full-Stack<br />
          <span className="font-normal italic text-[#ffdd00] font-[Playfair]">Creative</span>  Team.. Without Any of  <br />
          <span className="text-[22px] md:text-[40px] lg:text-[66px] font-bold text-[#c4c7d9] leading-0 lg:leading-[72.6px]">the Downsides, just imagine</span>
        </motion.h1>
        <div className="flex flex-col items-center gap-4 w-full" />
      </div>

      <div className="flex flex-col xl:flex-row gap-8 ml-4">
        <div className="flex flex-col gap-8">
          <Card
            className="
    rounded-[30px] border-0 bg-transparent shadow-none
    w-full
    max-w-[360px] lg:w-[392px]
    min-h-[179px]
  "
          >
            <CardContent
              className="
      flex flex-col gap-4
      p-4 sm:p-5 md:p-6
    "
            >
              <div className="flex flex-col gap-3 sm:gap-4 ml-4 lg:ml-0 font-[Outfit]">
                <h2
                  className="
          font-h4-CARD font-[number:var(--h4-CARD-font-weight)]
          text-[20px]
          md:text-[30px]
          
          text-dart-contentc5c8da
          
          lg:text-[length:var(--h4-CARD-font-size)]
          tracking-[var(--h4-CARD-letter-spacing)]
          leading-[var(--h4-CARD-line-height)]
          [font-style:var(--h4-CARD-font-style)]
          text-balance
        "
                >
                  Videos, Designs, Copy. Zero time from you, all the results from us.
                </h2>

                <p
                  className="
          font-p3 font-[number:var(--p3-font-weight)]
          text-dart-contentc5c8da
          text-[14px]
          md:text-[20px]
          lg:text-[length:var(--p3-font-size)]
          tracking-[var(--p3-letter-spacing)]
          leading-[var(--p3-line-height)]
          [font-style:var(--p3-font-style)]
        "
                >
                  NineFigures test creatives, analyze performance, generate ideas,
                  write scripts, source talent, secure locations, shoot, edit—
                  everything bundled into one streamlined creative engine.
                </p>
              </div>

              <Button
                className="
        mt-1 ml-4 lg:ml-0
         w-[226.41px] lg:w-full
        h-[50.77px]
        bg-e-9c-9-8e
        rounded-[8.12px]
        shadow-[4.06px_4.06px_0px_#ffffff]
        hover:bg-e-9c-9-8e/90
        border-0
        sm:self-start
      "
              >
                <div className="flex items-center justify-center sm:justify-start gap-[12.18px]">
                  <span className="text-[16px] md:text-[18.3px] tracking-[-0.91px] [font-family:'Figtree',Helvetica] font-medium text-black leading-[normal]">
                    Scale Up Call
                  </span>
                  <ArrowUpRightIcon className="w-[18px] h-[18px] md:w-[20.31px] md:h-[20.31px] text-black" />
                </div>
              </Button>
            </CardContent>
          </Card>


          <Card className="ml-4 lg:ml-0 w-[330px] md:[400px] h-[150px] lg:h-[179px]  lg:w-[392px] rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="flex flex-row items-center justify-between p-8 h-full gap-4">
              {/* TEXT LEFT */}
              <div className="flex flex-col gap-1">
                <div className="[font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[36px] sm:text-[44px] tracking-[-2.00px] leading-[44px] sm:leading-[52px] whitespace-nowrap">
                  3 DAYS
                </div>
                <div className="[font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-xs sm:text-sm tracking-[0] leading-[16.8px]">
                  Average Delivery Time
                </div>
              </div>

              {/* IMAGE RIGHT */}
              <img
                className="w-[120px] h-[110px] sm:w-[137px] sm:h-[125px]"
                alt="Image"
                src="/image-12.png"
              />
            </CardContent>
          </Card>

        </div>

        <div className="flex">
          <video
            className="w-[392px] h-[500px] rounded-[30px] object-cover"
            src="/girl.mp4"      // replace with actual video file
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        <div className="flex flex-col gap-8 ">
          <Card className="p-[0.5rem] flex-1 w-[330px] lg:w-[392px]  ml-4 lg:ml-0 rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="flex flex-row items-center justify-between gap-2 ">
              {/* TEXT LEFT */}
              <div className="flex flex-col w-full sm:w-[233px]">
                <div className="inline-flex items-center">
                  <div className="[font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                    $
                  </div>

                  <div className="inline-flex items-center">
                    <div className="w-9 h-[52px] overflow-hidden">
                      <div className="inline-flex flex-col gap-3">
                        {numberScrollData1.map((num, index) => (
                          <div
                            key={index}
                            className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                              }`}
                          >
                            {num}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="-ml-0.5 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] tracking-[0] leading-[52px]">
                      .
                    </div>

                    <div className="w-9 h-[52px] -ml-0.5 overflow-hidden">
                      <div className="inline-flex flex-col gap-3">
                        {numberScrollData2.map((num, index) => (
                          <div
                            key={index}
                            className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                              }`}
                          >
                            {num}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="-ml-0.5 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] tracking-[0] leading-[52px]">
                      M
                    </div>
                  </div>
                </div>

                <div className="[font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-sm tracking-[0] leading-[16.8px]">
                  Record Revenue From A Creative
                </div>
              </div>

              {/* IMAGE RIGHT */}
              <img
                className="w-[114px] h-[147px] shrink-0"
                alt="Image"
                src="/image-10.png"
              />
            </CardContent>
          </Card>


          <Card className="flex-1 w-[330px] lg:w-[392px]  ml-4 lg:ml-0 rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="p-[1rem] flex flex-row items-center justify-between gap-2  ">
              {/* TEXT LEFT */}
              <div className="flex flex-col w-full sm:w-[233px]">
                <div className="inline-flex items-center">
                  <div className="w-9 h-[52px] overflow-hidden">
                    <div className="inline-flex flex-col gap-3 ">
                      {numberScrollData1.map((num, index) => (
                        <div
                          key={index}
                          className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                            }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-9 h-[52px] -ml-0.5 overflow-hidden">
                    <div className="inline-flex flex-col gap-3">
                      {numberScrollData2.map((num, index) => (
                        <div
                          key={index}
                          className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                            }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-9 h-[52px] -ml-0.5 overflow-hidden">
                    <div className="inline-flex flex-col gap-3">
                      {numberScrollData3.map((num, index) => (
                        <div
                          key={index}
                          className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                            }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-9 h-[52px] -ml-0.5 overflow-hidden">
                    <div className="inline-flex flex-col gap-3">
                      {numberScrollData4.map((num, index) => (
                        <div
                          key={index}
                          className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                            }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-9 h-[52px] -ml-0.5 overflow-hidden">
                    <div className="inline-flex flex-col gap-3">
                      {numberScrollData5.map((num, index) => (
                        <div
                          key={index}
                          className={`w-9 [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] text-center tracking-[0] leading-[52px] ${index === 0 ? "mt-[-1.00px]" : ""
                            }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-sm leading-[16.8px] [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa tracking-[0] pl-3 lg:pl-0">
                  Creatives Produced Since 2020
                </div>
              </div>

              {/* IMAGE RIGHT */}
              <img
                className="w-[133px] h-36 shrink-0 pr-2"
                alt="Image"
                src="/image-11.png"
              />
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
};
