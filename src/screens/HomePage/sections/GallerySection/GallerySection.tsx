"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

const galleryItems = [
  {
    id: 1,
    title: "Strategy,\nHandled",
    description:
      "Your dedicated CMO who's driven by problem solving. While connecting the dots between departments.",
    bgColor: "bg-[#4187fb]",
    textColor: "text-dart-contente0e6fa",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1.png",
    imageTop: "top-[-68px]",
    imageLeft: "left-[-31px]",
  },
  {
    id: 2,
    title: "Media Buying,\nOptimized",
    description:
      "A numbers game based on creatives. Seamless processes for communication between creatives and ad buyers.",
    bgColor: "bg-[#313b6e]",
    textColor: "text-dart-contentc5c8da",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-1.png",
    imageTop: "top-[-68px]",
    imageLeft: "left-[-31px]",
  },
  {
    id: 3,
    title: "Creatives,\nProduced",
    description:
      "Forget scripting, briefing, management, reviewals. We take care of everything.",
    bgColor: "bg-[#4c5890]",
    textColor: "text-dart-contente0e6fa",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-2.png",
    imageTop: "top-[-68px]",
    imageLeft: "left-[-31px]",
  },
];

export const GallerySection = () => {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-[300vh] flex flex-col items-center">
        {galleryItems.map((item, index) => (
          <CardWrapper key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
};

const CardWrapper = ({ item, index }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // triggers when card is centered
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0 });
    } else {
      controls.start({ opacity: 0, y: 50 });
    }
  }, [isInView, controls]);

  return (
    <div
      ref={ref}
      className="relative w-full h-screen flex justify-center items-center"
    >
      <motion.div
        animate={controls}
        initial={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className={`sticky top-[50%] -translate-y-1/2 w-full max-w-[1345px]`}
        style={{ zIndex: 100 - index }}
      >
        <Card
          className={`${item.bgColor} w-full h-[596px] px-[101.53px] py-[50.77px] rounded-[50.77px] border-0 overflow-hidden relative`}
        >
          <CardContent className="p-0 flex items-center gap-[32.49px] h-full relative">
            <div
              className={`absolute top-[calc(50%_-_375px)] left-[-115px] w-[184px] text-[379.6px] leading-[417.5px] opacity-10 [font-family:'Outfit',Helvetica] font-bold text-white tracking-[0]`}
            >
              {item.id}
            </div>

            <div className="flex flex-col items-start w-[484.3px] gap-[48.73px]">
              <div className="flex flex-col items-start w-full gap-[24.37px]">
                <h3 className="w-full mt-[-1.02px] [font-family:'Outfit',Helvetica] font-bold text-[#C5C8DA] tracking-[0] whitespace-pre-line text-[48.7px] leading-[53.6px]">
                  {item.title}
                </h3>
                <p
                  className={`w-full [font-family:'Outfit',Helvetica] font-normal tracking-[0] ${item.textColor} text-[20.3px] leading-[28.4px]`}
                >
                  {item.description}
                </p>
              </div>

              <Button className="bg-e-9c-9-8e hover:bg-e-9c-9-8e/90 text-black [font-family:'Figtree',Helvetica] font-medium w-[226.41px] h-[50.77px] rounded-[8.12px] text-[18.3px] tracking-[-0.91px] shadow-[4.06px_4.06px_0px_#ffffff]">
                <span className="flex items-center gap-[12.18px]">
                  Scale Up Call
                  <ArrowUpRightIcon className="w-[20.31px] h-[20.31px]" />
                </span>
              </Button>
            </div>

            <div
              className={`flex flex-col items-start bg-app-border rotate-[-15deg] shadow-[0px_0px_80.49px_#072a3f33] absolute w-[589px] gap-[11.71px] p-[14.63px] top-[153px] left-[664px] rounded-[17.56px]`}
            >
              <div className="relative w-full overflow-hidden h-[316.1px] rounded-[11.71px] [background:url(./public/frame-293-3.png)_50%_50%_/_cover]">
                <img
                  className={`absolute ${item.imageTop} ${item.imageLeft} w-[593px] h-[448px] rotate-[15deg] object-cover`}
                  alt={`Gallery item ${item.id}`}
                  src={item.image}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
