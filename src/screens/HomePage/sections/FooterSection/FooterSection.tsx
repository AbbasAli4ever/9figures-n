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
    <footer className="relative w-full bg-[#0c112a]  overflow-hidden pt-[5px] sm:pt-[100px]">
       <div
          className="absolute block sm:hidden left-[-50px] -bottom-[50px] rotate-45 h-[200px] w-[200px] blur-[50px] -z-999"
          style={{
            background:
              "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
          }}
        ></div>
      <div className="relative max-w-[1440px] mx-auto z-10">
        <div className="px-4 sm:px-7 lg:px-16 py-5 sm:py-7 lg:py-10">
          <div className="flex flex-col xl:flex-row items-start sm:items-center md:items-start justify-between gap-6 sm:gap-12 lg:gap-24 ml-0 ">
            <div className="flex flex-col items-start gap-4 sm:gap-6 max-w-[641px]">
              <img
                className="w-[104px] h-[24px] lg:w-[238px] lg:h-[55px]"
                alt="9Figures Logo"
                src="/group-4-1-2.png"
              />

              <p className="[font-family:'Outfit',Helvetica] text-[14px] sm:text-[16px] lg:text-[29px] leading-0 lg:leading-[48px] tracking-[0] w-full lg:w-full">
                <span className="font-light text-white">
                  Scale Beyond Seven &amp; Eight Figures.Build The 
                </span>
                <span className="font-medium text-[#ffdd00]"> Nine-Figure</span>
                <span className="font-light text-white">
                  &nbsp;&nbsp;Brand You Were Born To Lead.
                </span>
              </p>
            </div>

            <div className="flex flex-row items-start gap-16 sm:gap-24">
              <nav className="flex flex-col items-start gap-6">
                <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-[18px] sm:text-xl tracking-[0] leading-[24.0px]">
                  Company
                </h3>

                <ul className="flex flex-col items-start gap-3">
                  {companyLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="font-p2 font-[number:var(--p2-font-weight)] text-[#fefefe99] text-[17px] sm:text-xl tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)] hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav className="flex flex-col items-start gap-6">
                <h3 className="[font-family:'Outfit',Helvetica] font-medium text-white text-[18px] sm:text-xl tracking-[0] leading-[24.0px]">
                  Connect With Us
                </h3>

                <ul className="flex flex-col items-start gap-3">
                  {socialLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="flex items-center gap-2 font-p2 font-[number:var(--p2-font-weight)] text-[#fefefe99] text-[17px] sm:text-xl tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)] hover:text-white transition-colors"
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

        <div className="flex flex-row items-center px-4 sm:px-16 justify-between  py-6  border-t border-[#ffffff1a]">
  <p className="[font-family:'Outfit',Helvetica] font-medium text-white text-[12px] sm:text-[14px] tracking-[0] leading-[21px] text-start">
    © 2025 All Right Reserved by 9FIGURES
  </p>

  <Button
    variant="outline"
    className="inline-flex items-center gap-3 px-2 sm:px-3 py-2 rounded-[48px] border border-[#ffffff4c] bg-transparent hover:bg-white/10 transition-colors"
  >
    <img className="w-5 h-5" alt="Back to top" src="/phone.svg" />
    
    <span className="hidden sm:inline-block [font-family:'Outfit',Helvetica] font-medium text-white text:sm lg:text-base tracking-[0] leading-[19.2px]">
      Back To Top
    </span>
  </Button>
</div>

      </div>

      {/* Custom Background with Gradient Image */}
      <div
        className="absolute top-[345px] left-[-679px] w-full h-[1158px] rounded-[1059.5px/579px] blur-[700.85px] pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, #2062BA 0%, rgba(98, 10, 222, 0.8) 50%, rgba(128, 0, 128, 0) 100%), url('/path/to/gradient.png')`,
          backgroundSize: 'cover', // Ensures the image covers the area
          backgroundPosition: 'center', // Centers the image within the element
          backgroundRepeat: 'no-repeat', // Prevents image repetition
        }}
      />

      {/* Additional Decorations */}
      <img
        className="absolute top-10 sm:top-[-162px] -left-20 sm:left-[-197px] w-[400px] sm:w-[744px] h-[150px] sm:h-[523px] pointer-events-none"
        alt="Vector decoration"
        src="/vector.svg"
      />

      <img
        className="absolute top-28 sm:top-[85px] left-24 sm:left-[289px] w-[400px] sm:w-[744px] h-[150px] sm:h-[523px] pointer-events-none"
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
