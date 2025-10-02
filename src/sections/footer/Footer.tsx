"use client";
import Image from "next/image";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaPinterest,
  FaGithub,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-gray-300 py-12 px-8">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between gap-10">
        {/* Left Section */}
        <div className="flex-1">
          <Image
            src="/home/navbar/logo.png"
            alt="Logo"
            width={120}
            height={40}
            className="h-10 w-auto object-contain mb-5"
            priority
          />
          <p className="mb-6 text-sm leading-relaxed">
            We are committed to delivering the best <br /> solutions for your
            business. Join us on our journey to build <br />
            innovative and sustainable brands.
          </p>
          <div className="flex space-x-2">
            {[
              FaFacebookF,
              FaTwitter,
              FaLinkedinIn,
              FaInstagram,
              FaYoutube,
              FaPinterest,
              FaGithub,
            ].map((Icon, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-8 h-8 rounded-full border-1 border-gray-700 bg-neutral-800 hover:text-white cursor-pointer transition"
              >
                <Icon size={12} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-5">
          {/* Middle Section - 3 columns as grid */}
          <div className="flex-[2] grid grid-cols-1 md:grid-cols-3 gap-10 ">
            {/* Column 1 */}
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Press</li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">
                Services
              </h3>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>Marketing</li>
                <li>Design</li>
                <li>Development</li>
                <li>Consulting</li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center space-x-2">
                  <FaPhone /> <span>+123 456 789</span>
                </li>
                <li className="flex items-center space-x-2">
                  <FaEnvelope /> <span>info@logfo.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <FaMapMarkerAlt /> <span>123 Street, City</span>
                </li>
                <li className="flex items-center space-x-2">
                  <FaMapMarkerAlt /> <span>Country, ZIP</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section - Button */}

          <button
            onClick={scrollToTop}
            className="bg-red-600 w-15 h-15 text-white flex items-center justify-center rounded-full hover:bg-red-700 transition"
          >
            <Image
              src="/footer/arrowup.png"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
