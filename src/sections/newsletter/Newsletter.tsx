"use client";
import React from "react";
import Button from "@/src/components/button/Button";

const Newsletter: React.FC = () => {
  return (
    <section
      className="relative z-10 w-full flex items-center justify-center bg-cover bg-center py-24 sm:py-32"
      style={{
        backgroundImage: "url(/newsletter/mesh.png)",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay (optional for readability) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-4">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 leading-tight text-white">
          Effortless Customer <br />
          <span className="font-bold">Management</span>
        </h1>

        {/* Paragraph */}
        <p className="text-sm sm:text-md md:text-lg text-gray-200 mb-6 px-2 sm:px-6">
          Say goodbye to complexity and manage every
          <br /> customer with ease, speed, and confidence.
        </p>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full sm:w-auto sm:flex-grow px-4 py-2 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <Button
            width="clamp(100%, 100%, 236px)"
            text="Get Started"
            textSize="text-xs sm:text-sm md:text-base"
          />
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
