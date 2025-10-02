"use client";

import ContactForm from "@/src/components/contactComponents/ContactForm";
import Image from "next/image";

export default function Contact() {
  const contactInfo = [
    {
      title: "Address",
      desc: "How we can help you?",
    },
    {
      title: "Email",
      desc: "contact@example.com",
    },
    {
      title: "Phone",
      desc: "+123 456 789",
    },
  ];

  return (
    <div className="relative w-full flex flex-col items-center justify-center" id="contact">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center gap-3 mt-12 sm:mt-16 md:mt-20 px-4 text-center">
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Contact Us
        </h1>
        <p className="text-sm sm:text-lg md:text-xl text-gray-600">
          How we can help you?
        </p>
      </div>

      {/* Background Wrapper */}
      <div
        
        className="w-full flex flex-col items-center justify-center overflow-hidden py-16 sm:py-24 md:py-32 lg:py-40 px-4 bg-[url('/contact/background.png')] bg-no-repeat bg-cover bg-top-center"
      >
        {/* 3 Info Boxes */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center sm:justify-between items-center gap-10 sm:gap-8 md:gap-12 w-full sm:w-[90%] lg:w-[70%] xl:w-[60%] mb-12 sm:mb-16">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-3 text-white text-center max-w-[260px] sm:max-w-[300px]"
            >
              <Image
                src="/contact/pin.png" // placeholder icon for all
                alt={`${item.title} icon`}
                width={60}
                height={60}
                className="rounded-lg shadow-lg w-12 sm:w-14 md:w-16 h-auto"
              />
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="w-full sm:w-[90%] lg:w-[70%] xl:w-[60%] px-2 sm:px-4">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
