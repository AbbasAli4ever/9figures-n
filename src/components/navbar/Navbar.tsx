"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Button from "../button/Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null); // 👈 Ref for navbar

  const pages = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "What We Do", href: "/services" },
    { name: "Process", href: "/process" },
    { name: "Contact", href: "/contact" },
  ];

  // GSAP Animation
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <>
      <nav ref={navRef} className="w-full bg-transparent shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          {/* Left - Logo */}
          <Link href="/">
            <Image
              src="/home/navbar/logo.png"
              alt="Logo"
              width={120}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Center - Pages (Desktop only) */}
          <div className="hidden lg:flex space-x-8">
            {pages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="text-white hover:text-[#D12020] transition"
              >
                {page.name}
              </Link>
            ))}
          </div>

          {/* Right - Button (Desktop only) */}
          <div className="hidden lg:block">
            <Button text="GET A QUOTE" textSize="text-sm" />
          </div>

          {/* Mobile/Tablet Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-2xl focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Dropdown */}
        {isOpen && (
          <div className="lg:hidden bg-black/80 backdrop-blur-sm shadow-lg px-4 py-4 space-y-4">
            {pages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="block text-white hover:text-[#D12020] transition"
              >
                {page.name}
              </Link>
            ))}
            <Button text="GET A QUOTE" width="w-full" height="h-11" />
          </div>
        )}

        {/* Bottom Red Divider */}
        <div className="w-full h-[1px]">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-[#D12020] to-transparent opacity-60" />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
