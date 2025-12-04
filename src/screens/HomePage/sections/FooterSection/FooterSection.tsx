import { ArrowUpRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

const companyLinks = [
  { label: "Home" },
  { label: "About" },
  { label: "Services" },
  { label: "Projects" },
  { label: "Career" },
];

const socialLinks = [
  { icon: "/phone-1.svg", label: "Facebook" },
  { icon: "/phone-2.svg", label: "Instagram" },
  { icon: "/phone-5.svg", label: "Tiktok" },
  { icon: "/phone-3.svg", label: "Youtube" },
  { icon: "/phone-4.svg", label: "Linkedin" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#0c112a] overflow-hidden">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-20">
        <div className="pt-[150px] pl-6 lg:pl-8 pb-[98px]">
          <div className="flex flex-col xl:flex-row items-center md:items-start justify-between gap-12 lg:gap-24 ml-0 md:ml-8">
            <div className="flex flex-col items-start gap-6 max-w-[641px]">
              <img
                className="w-[104px] h-[24px] lg:w-[238px] lg:h-[55px]"
                alt="9Figures Logo"
                src="/group-4-1-2.png"
              />

              <p className="[font-family:'Outfit',Helvetica] text-[16px] lg:text-[32px] leading-0 lg:leading-[48px] tracking-[0] w-[300px] lg:w-full">
                <span className="font-light text-white">
                  Scale Beyond Seven &amp; Eight Figures.Build The&nbsp;&nbsp;
                </span>
                <span className="font-medium text-[#ffdd00]">Nine-Figure</span>
                <span className="font-light text-white">
                  &nbsp;&nbsp;Brand You Were Born To Lead.
                </span>
              </p>
            </div>

            <div className="flex flex-row items-start gap-12 sm:gap-24">
              <nav className="flex flex-col items-start gap-6">
                <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-xl tracking-[0] leading-[24.0px]">
                  Company
                </h3>

                <ul className="flex flex-col items-start gap-3">
                  {companyLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="font-p2 font-[number:var(--p2-font-weight)] text-[#fefefe99] text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)] hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav className="flex flex-col items-start gap-6">
                <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-xl tracking-[0] leading-[24.0px]">
                  Connect With Us
                </h3>

                <ul className="flex flex-col items-start gap-3">
                  {socialLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="flex items-center gap-2 font-p2 font-[number:var(--p2-font-weight)] text-[#fefefe99] text-[length:var(--p2-font-size)] tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)] hover:text-white transition-colors"
                      >
                        <img
                          className="w-5 h-5"
                          alt={link.label}
                          src={link.icon}
                        />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-row items-center gap-[1rem] md:gap-[20rem] lg:gap-[38rem]    py-8  border-t border-[#ffffff1a]">
  <p className="[font-family:'Outfit',Helvetica] font-medium text-white text-[14px] tracking-[0] leading-[21px] pl-[8rem] md:pl-2 lg:pl-8 text-center sm:text-left">
    © 2025 All Right Reserved by 9FIGURES
  </p>

  <Button
    variant="outline"
    className="inline-flex items-center gap-3 px-3 py-2 rounded-[48px] border border-[#ffffff4c] bg-transparent hover:bg-white/10 transition-colors"
  >
    <img className="w-5 h-5" alt="Back to top" src="/phone.svg" />
    
    <span className="hidden sm:inline-block [font-family:'Outfit',Helvetica] font-medium text-white text-base tracking-[0] leading-[19.2px]">
      Back To Top
    </span>
  </Button>
</div>

      </div>

      {/* Custom Background with Gradient Image */}
      <div
        className="absolute top-[345px] left-[-679px] w-full h-[1158px] rounded-[1059.5px/579px] blur-[700.85px] pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, #2062BA 0%, rgba(165, 33, 191, 0.8) 50%, rgba(128, 0, 128, 0) 100%), url('/path/to/gradient.png')`,
          backgroundSize: 'cover', // Ensures the image covers the area
          backgroundPosition: 'center', // Centers the image within the element
          backgroundRepeat: 'no-repeat', // Prevents image repetition
        }}
      />

      {/* Additional Decorations */}
      <img
        className="absolute top-[-162px] left-[-197px] w-[744px] h-[523px] pointer-events-none"
        alt="Vector decoration"
        src="/vector.svg"
      />

      <img
        className="absolute top-[85px] left-[289px] w-[744px] h-[523px] pointer-events-none"
        alt="Vector decoration"
        src="/vector.svg"
      />

      <img
        className="absolute top-80 left-[780px] w-[744px] h-[523px] pointer-events-none"
        alt="Vector decoration"
        src="/vector.svg"
      />
    </footer>
  );
};
