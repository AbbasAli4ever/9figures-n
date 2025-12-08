import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonialData = [
  {
    stars: "/container.svg",
    text: "We came to 9Figures with inconsistent sales and no real growth strategy.Their team rebuilt our funnels, fixed our creatives, redesigned our offers, and helped us scale profitably across Meta, TikTok, and Amazon.The clarity, transparency, and results are unmatched.",
    metrics: [
      { value: "+42%", label: "Customer retention" },
      { value: "+78%", label: "Conversion rate" },
    ],
    author: "Ayesha Khan",
    role: "Founder of a Beauty eCommerce Brand",
  },
  {
    stars: "/container.svg",
    text: "We came to 9Figures with inconsistent sales and no real growth strategy.Their team rebuilt our funnels, fixed our creatives, redesigned our offers, and helped us scale profitably across Meta, TikTok, and Amazon.The clarity, transparency, and results are unmatched.",
    metrics: [
      { value: "+42%", label: "Customer retention" },
      { value: "+78%", label: "Conversion rate" },
    ],
    author: "Ayesha Khan",
    role: "Founder of a Beauty eCommerce Brand",
  },
  {
    stars: "/container.svg",
    text: "We didn't just get ads. We got business strategy, product guidance, landing pages, email flows, Amazon setup, and even backend financial structure support. They don't operate like an agency — they operate like a growth partner",
    metrics: [
      { value: "+54%", label: "Repeat Purchase Rate" },
      { value: "2.7×", label: "Store-wide Conversion Rate Increase" },
    ],
    author: "Leo Martínez",
    role: "Co-Founder of a Global Fashion Brand",
  },
];

export const ServicesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col xl:flex-row items-center gap-4 sm:gap-8 relative z-10 px-4 sm:px-[100px] py-[40px] sm:py-[150px] w-full">
      <Card className="flex flex-col w-full sm:w-[330px] xl:w-full h-[475px] items-start gap-[100px] px-6 py-6 flex-1 rounded-[30px] border border-solid border-[#374467] bg-transparent">
        <CardContent className="p-0 w-full h-full flex flex-col gap-[50px]">
          <img className="w-[156px] h-9" alt="Group" src="/group-4-1-1.png" />

          <div className="w-[277px] sm:w-[257px] [font-family:'Lato',Helvetica] font-normal text-transparent text-[44px] tracking-[0] leading-[44px]">
            <span className="font-bold text-white leading-[48.4px]">
              What Founders Say About{" "}
            </span>

            <span className="[font-family:'Playfair_Display',Helvetica] font-semibold text-[#ffdd00] text-[66px] leading-[66px]">
              9Figure
            </span>
          </div>
        </CardContent>
      </Card>
 <div
          className="absolute hidden sm:block right-[200px] -bottom-[1200px] rotate-45 h-[2000px] w-[400px] blur-[200px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
        ></div>
      {testimonialData.map((testimonial, index) => (
        <Card
          key={index}
          className="flex flex-col gap-10 sm:gap-0 z-10 w-full sm:w-[330px] xl:w-full h-[475px] items-start justify-between p-6 flex-1 bg-headings rounded-[30px] border-0"
        >
          <CardContent className="p-0 w-full flex flex-col gap-2">
            <img
              className="w-[116px] h-5"
              alt="Container"
              src={testimonial.stars}
            />

            <p className="font-[Outfit] font-normal text-[#E0E6FA] text-[14px] sm:text-[16px] tracking-[0] leading-[23.8px] mb-4">
              {testimonial.text}
            </p>
          </CardContent>

          <CardContent className="p-0 w-full flex flex-col gap-4">
            <div className="flex items-start gap-8 w-full">
              {testimonial.metrics.map((metric, metricIndex) => (
                <div key={metricIndex} className="flex flex-col gap-1 flex-1">
                  <div className="[font-family:'Outfit',Helvetica] font-normal text-e-9c-9-8e text-2xl leading-6 whitespace-nowrap">
                    {metric.value.includes("×") ? (
                      <span className="font-medium text-[40px] tracking-[-0.4px] leading-10">
                        {metric.value}
                      </span>
                    ) : (
                      <>
                        <span className="font-[number:var(--h4-CARD-font-weight)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] font-h4-CARD [font-style:var(--h4-CARD-font-style)] text-[length:var(--h4-CARD-font-size)]">
                          {metric.value.charAt(0)}
                        </span>
                        <span className="font-medium text-[40px] tracking-[-0.16px] leading-10">
                          {metric.value.slice(1)}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] [font-style:var(--p3-font-style)]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <img
              className="w-full h-px object-cover"
              alt="Line"
              src="/line-12.svg"
            />

            <div className="flex flex-col items-start gap-3">
              <div className="bg-[linear-gradient(90deg,rgba(255,255,255,1)_17%,rgba(175,190,250,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-transparent text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] whitespace-nowrap [font-style:var(--h4-CARD-font-style)]">
                {testimonial.author}
              </div>

              <div className="font-p3 font-[number:var(--p3-font-weight)] text-dart-contente0e6fa text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)] whitespace-nowrap [font-style:var(--p3-font-style)]">
                {testimonial.role}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};
