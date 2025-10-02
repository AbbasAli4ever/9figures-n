"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/src/components/button/Button";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div
      className="relative w-full max-w-6xl mx-auto bg-[#1F1615] p-4 sm:p-6 md:p-10 rounded-xl flex flex-col md:flex-row items-center justify-center gap-8 overflow-hidden z-0"
      style={{ boxShadow: "inset 0 0 4px gray" }}
    >
      {/* Left Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src="/contact/Map.png"
          alt="Contact Illustration"
          width={500}
          height={500}
          className="rounded-lg shadow-lg w-full h-auto object-cover"
        />
      </div>

      {/* Right Form */}
      <div className="w-full md:w-1/2 shadow-lg rounded-lg text-left">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-start text-white">
          Say Hello
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-1 text-gray-200"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 bg-white/5 text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1 text-gray-200"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 bg-white/5 text-white"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-1 text-gray-200"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us how we can help you..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 bg-white/5 text-white"
            />
          </div>

          {/* Button */}
          <Button
            text="Send Message"
            width="w-full"
            height="h-12"
            textSize="text-base"
          />
        </form>
      </div>

      {/* Background Glow */}
      <div className="absolute -bottom-8 sm:-bottom-12 md:-bottom-16 right-4 sm:right-6 md:right-10 w-24 sm:w-32 md:w-40 lg:w-[70%] h-20 sm:h-28 md:h-36 lg:h-48 bg-gradient-to-tr from-[#D12020]/40 via-[#D12020]/60 to-transparent blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}
