import React, { useState } from "react";
import { Button } from "../ui/button";

const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "Best Sellers", href: "#" },
  { label: "Done for you", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Creative Portfolio", href: "#" },
];

export const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Header Container */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0c112a]/80 backdrop-blur-sm">
        <div className="flex w-full max-w-[1240px] mx-auto items-center justify-between px-4 py-6 sm:px-6 md:px-8 lg:px-10 xl:px-4">
          {/* Logo */}
          <div className="flex-shrink-0 mt-1">
            <img
              className="w-[140px] h-auto sm:w-[120px] md:w-[140px]"
              alt="9 Figures Logo"
              src="/group-4-1-3.png"
            />
          </div>

          {/* Desktop Navigation - Hidden on mobile/tablet */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navigationLinks.map((link, index) =>
              link.href.startsWith("http") ? (
                <a
                  key={index}
                  className="font-normal text-dart-contente0e6fa text-base xl:text-lg hover:text-[#FFDD00] transition-colors duration-200"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  key={index}
                  className="font-normal text-dart-contente0e6fa text-base xl:text-lg cursor-pointer hover:text-[#FFDD00] transition-colors duration-200"
                  href={link.href}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA - Hidden on mobile/tablet */}
          <Button
            variant="outline"
            className="hidden lg:flex h-[42px] xl:h-[46px] px-6 xl:px-8 py-4 xl:py-5 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-[#dfe5f9]/10 hover:border-[#FFDD00] transition-all duration-200"
          >
            <span className="font-semibold text-dart-contente0e6fa text-base xl:text-lg">
              Contact Us
            </span>
          </Button>

          {/* Mobile Hamburger Menu Button */}
          <button
            className="flex lg:hidden text-white text-3xl focus:outline-none hover:text-[#FFDD00] transition-colors duration-200 z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile/Tablet Dropdown Menu - Slide-in from right */}
      <div
        className={`lg:hidden fixed top-0 right-0 w-[75%] sm:w-[60%] md:w-[50%] h-full bg-[#0c112a] shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-start gap-6 p-8 mt-20">
          {navigationLinks.map((link, index) =>
            link.href.startsWith("http") ? (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dart-contente0e6fa text-lg sm:text-xl font-medium hover:text-[#FFDD00] transition-colors duration-200 w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={index}
                href={link.href}
                className="text-dart-contente0e6fa text-lg sm:text-xl font-medium cursor-pointer hover:text-[#FFDD00] transition-colors duration-200 w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            )
          )}

          {/* Mobile Contact Button */}
          <Button
            variant="outline"
            className="mt-6 h-[46px] sm:h-[50px] px-6 py-4 rounded-[32px] border border-[#dfe5f9] bg-transparent hover:bg-[#dfe5f9]/10 hover:border-[#FFDD00] transition-all duration-200 w-full"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="font-semibold text-dart-contente0e6fa text-base sm:text-lg">
              Contact Us
            </span>
          </Button>
        </nav>
      </div>

      {/* Overlay - Darkens background when mobile menu is open */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-30 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};
