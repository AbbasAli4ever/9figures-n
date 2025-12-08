"use client";

import { ArrowUpRight } from "lucide-react";

import { useRef, useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const galleryItems = [
  {
    id: 1,
    title: "Strategy,\nHandled",
    description:
      "Your dedicated CMO who's driven by problem solving. While connecting the dots between departments.",
    bgColor: "bg-[#4187fb]",
    textColor: "text-[#E0E6FA]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#609cff]",
  },
  {
    id: 2,
    title: "Media Buying,\nOptimized",
    description:
      "A numbers game based on creatives. Seamless processes for communication between creatives and ad buyers.",
    bgColor: "bg-[#FCBD31]",
    textColor: "text-[#48494B]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-1.png",
    titleColor: "text-black",
    CardBGColor: "bg-[#FDF0AC]",
  },
  {
    id: 3,
    title: "Creatives,\nProduced",
    description:
      "Forget scripting, briefing, management, reviewals. We take care of everything.",
    bgColor: "bg-[#f85420]",
    textColor: "text-[#e0e6fa]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-2.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#fb926e]",
  },
  {
    id: 4,
    title: "Email\nMarketing, Sorted",
    description:
      "Email strategy, automations, campaigns, email copy & design -- all focused on generating more revenue.",
    bgColor: "bg-[#823be7]",
    textColor: "text-[#e0e6fa]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-3.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#b386f4]",
  },
];

export const GallerySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [isHeadingInView, setIsHeadingInView] = useState(false);
  

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const windowHeight = window.innerHeight;

      // Check if heading is in view
      if (headingRef.current) {
        const headingRect = headingRef.current.getBoundingClientRect();
        setIsHeadingInView(headingRect.top < windowHeight * 0.8);
      }

      // Section should be sticky when it reaches the top
      if (sectionTop <= 0 && sectionBottom > windowHeight) {
        setIsSticky(true);
        setHasFinished(false);
      } 
      // Section has finished, cards should stay at final position
      else if (sectionBottom <= windowHeight) {
        setIsSticky(false);
        setHasFinished(true);
      }
      // Section hasn't reached sticky position yet
      else {
        setIsSticky(false);
        setHasFinished(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full -mt-[120px] sm:mt-[100px]"
      style={{ height: `${(galleryItems.length + 1) * 100}vh` }}
    >
   
     <div 
  ref={headingRef}
  className="absolute top-[200px] sm:top-[-183px] left-0 right-0 flex justify-center px-4 z-10"
>
  <div className="flex flex-col w-full max-w-[340px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[672px] items-center gap-3 sm:gap-4 ">
    <h2
      className="self-stretch font-normal text-transparent text-[24px] sm:text-[28px] md:text-[30px] lg:text-[66px] text-center tracking-[0] leading-[30px] sm:leading-[30px] md:leading-[32px] lg:leading-[63px]"
      style={{ fontFamily: "'Outfit', Helvetica" }}
    >
      <span className="font-bold text-white  ">Full </span>
      <span className="font-semibold  italic text-[#ffdd00] " style={{ fontFamily: "'Playfair Display', Helvetica" }}>
        Circle <br className="hidden sm:block"/>
      </span>
      <span className="font-bold  text-white "> Performance</span>
    </h2>

    <p
      className="self-stretch font-normal text-[#fffefe99] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-center leading-[20px] sm:leading-[24px] md:leading-[26px] lg:leading-[28px] "
      style={{ fontFamily: "'Outfit', Helvetica" }}
    >
      From creatives to emails.
    </p>
  </div>
</div>


      {/* Cards Section */}
      <div className={`${isSticky ? 'fixed top-0 left-0' : hasFinished ? 'absolute bottom-0 left-0' : 'absolute top-0 left-0'} w-full h-screen flex items-center justify-center`}>
        <div className="w-full max-w-[1400px] px-4 md:px-8 lg:px-12">
          {galleryItems.map((item, index) => (
            <StackedCard 
              key={item.id} 
              item={item} 
              index={index} 
              total={galleryItems.length}
              sectionRef={sectionRef}
              isSticky={isSticky}
              hasFinished={hasFinished}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const StackedCard = ({ item, index, total, sectionRef, isSticky, hasFinished }: any) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top;
      const windowHeight = window.innerHeight;
      
      // Total scrollable distance within the section
      const totalScrollHeight = sectionRef.current.offsetHeight - windowHeight;
      
      // Current scroll position within the section (0 to totalScrollHeight)
      const scrollWithinSection = Math.max(0, -sectionTop);
      
      // Each card gets an equal portion of the scroll
      const cardScrollStart = (index / total) * totalScrollHeight;
      const cardScrollEnd = ((index + 1) / total) * totalScrollHeight;
      const cardScrollRange = cardScrollEnd - cardScrollStart;
      
      // Calculate progress for this card (0 to 1)
      let progress = 0;
      if (scrollWithinSection >= cardScrollStart && scrollWithinSection <= cardScrollEnd) {
        progress = (scrollWithinSection - cardScrollStart) / cardScrollRange;
      } else if (scrollWithinSection > cardScrollEnd) {
        progress = 1;
      }
      
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [index, total, sectionRef]);

  // Calculate transformations
  const scale = 1 - (scrollProgress * 0.05);
  const opacity = scrollProgress < 0.9 ? 1 : 1 - ((scrollProgress - 0.9) / 0.1);
  const yOffset = scrollProgress * -30;
  
  // Cards that are upcoming (not yet active)
  const isUpcoming = scrollProgress === 0 && index > 0;
  const translateY = isUpcoming ? 100 : 0;

  // If section has finished, show all cards stacked
  const finalScale = hasFinished ? 1 - (index * 0.05) : scale;
  const finalOpacity = hasFinished ? 1 : opacity;
  const finalYOffset = hasFinished ? -(index * 30) : yOffset;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center transition-all duration-200"
      style={{
        transform: `scale(${finalScale}) translateY(${finalYOffset + translateY}px)`,
        opacity: finalOpacity,
        zIndex: total - index,
        pointerEvents: scrollProgress > 0.1 && scrollProgress < 0.9 ? 'auto' : 'none',
      }}
    >
      <Card
        className={`${item.bgColor} w-full max-w-[340px] h-[250px] sm:max-w-[480px] sm:h-[560px] md:max-w-[700px] md:h-[420px] lg:max-w-[1200px] lg:h-[550px] xl:h-[596px] px-6 py-8 sm:px-8 sm:py-10 md:px-12 md:py-10 lg:px-20 lg:py-12 rounded-[24px] sm:rounded-[32px] lg:rounded-[50px] border-0 overflow-hidden relative shadow-2xl`}
      >
        <CardContent className="p-0 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 lg:gap-[32px] h-full relative">
          
          <div
            className="absolute top-[-60px] sm:top-[-80px] md:top-[-100px] lg:top-[calc(50%_-_375px)] left-[-30px] sm:left-[-40px] md:left-[-60px] lg:left-[-115px] w-[80px] sm:w-[120px] md:w-[140px] lg:w-[184px] text-[160px] sm:text-[220px] md:text-[260px] lg:text-[380px] leading-[180px] sm:leading-[240px] md:leading-[280px] lg:leading-[418px] opacity-10 font-bold text-white tracking-[0]"
            style={{ fontFamily: "'Outfit', Helvetica" }}
          >
            {item.id}
          </div>

        
          <div className="flex flex-col items-start w-full md:w-[55%] lg:w-[484px] gap-4 sm:gap-6 lg:gap-12 relative z-10">
            <div className="flex flex-col items-start w-full gap-3 sm:gap-4 lg:gap-6">
              <h3 
                className={`w-full ${item.titleColor} font-bold text-[#FFFFFF] tracking-[0] whitespace-pre-line text-[22px] sm:text-[36px] md:text-[38px] lg:text-[48px] leading-[22px] sm:leading-[40px] md:leading-[42px] lg:leading-[54px]`}
                style={{ fontFamily: "'Outfit', Helvetica" }}
              >
                {item.title}
              </h3>
              <p
                className={`w-[50%] sm:w-full font-normal tracking-[0] ${item.textColor} text-[13px] sm:text-[15px] md:text-[16px] lg:text-[20px] leading-[18px] sm:leading-[22px] md:leading-[24px] lg:leading-[28px]`}
                style={{ fontFamily: "'Outfit', Helvetica" }}
              >
                {item.description}
              </p>
            </div>

            <Button className="bg-[#FFDD00] hover:bg-[#e9c98e]/90 text-black font-medium w-[160px] sm:w-[180px] md:w-[200px] lg:w-[226px] h-[40px] sm:h-[44px] lg:h-[51px] rounded-[8px] text-[13px] sm:text-[14px] lg:text-[18px] tracking-[-0.5px] lg:tracking-[-0.9px] shadow-[2px_2px_0px_#ffffff] lg:shadow-[4px_4px_0px_#ffffff]">
              <span className="flex items-center gap-2 lg:gap-3">
                Scale Up Call
                <ArrowUpRight className="w-4 sm:w-[18px] lg:w-[20px] h-4 sm:h-[18px] lg:h-[20px]" />
              </span>
            </Button>
          </div>

          
          <div
            className={`flex flex-col items-start ${item.CardBGColor} shadow-[0px_0px_30px_rgba(7,42,63,0.2)] sm:shadow-[0px_0px_40px_rgba(7,42,63,0.2)] lg:shadow-[0px_0px_80px_rgba(7,42,63,0.2)] absolute w-[160px] sm:w-[200px] md:w-[240px] lg:w-[480px] xl:w-[589px] gap-[6px] sm:gap-[8px] lg:gap-[12px] p-[6px] sm:p-[8px] lg:p-[15px] bottom-[-30px] right-[-30px] sm:bottom-[-35px] sm:right-[-35px] md:bottom-[-20px] lg:bottom-[48px] md:right-[-40px] lg:top-[153px] lg:left-auto lg:right-[60px] xl:-right-[94px] xl:left-auto rounded-[10px] sm:rounded-[12px] lg:rounded-[18px] rotate-[-8deg] sm:rotate-[-10deg] lg:rotate-[-15deg]`}
          >
            <div className="relative bg-white w-full overflow-hidden h-[120px] sm:h-[150px] md:h-[180px] lg:h-[260px] xl:h-[316px] rounded-[6px] sm:rounded-[8px] lg:rounded-[12px]">
              <img
                className="absolute top-0 left-0 w-full h-full object-fit"
                alt={`Gallery item ${item.id}`}
                src={item.image}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GallerySection;