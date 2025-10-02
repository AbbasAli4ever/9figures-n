"use client";

import ServiceCard from "@/src/components/serviceComponents/ServiceCard";

const WhatWeDo: React.FC = () => {
  const services = [
    {
      heading: "Digital<br/>Marketing",
      img: "/services/serviceCard/Dmart.png",
      alt: "Digital Marketing",
      features: [
        "Paid Ads (Meta, TikTok, Google, YouTube)",
        "Performance Marketing (CRO, funnels, landing pages)",
        "Email & SMS Marketing",
        "SEO that actually ranks",
      ],
      
    },
    {
      heading: "Creative<br/>Studio",
      img: "/services/serviceCard/LightIcon.png",
      alt: "Creative Studio",
      features: [
        "Ad Creative Production (UGC, video, motion graphics)",
        "Branding & Visual Identity",
        "Social Media Content Strategy",
        "Website & Landing Page Design",
      ],
     
    },
    {
      heading: "Creative<br/>Design",
      img: "/services/serviceCard/GrowIcon.png",
      alt: "Creative Design",
      features: [
        "Full-funnel strategy (awareness → retention)",
        "Scaling eCommerce brands from 6 → 9 figures",
        "Data analytics & reporting",
      ],
      
    },
    {
      heading: "Content<br/>Strategy",
      img: "/services/serviceCard/Dmart.png",
      alt: "Content Strategy",
      features: [
        "Tailored content roadmaps",
        "Engaging social storytelling",
        "Cross-platform publishing",
      ],
      
    },
    {
      heading: "UI/UX<br/>Design",
      img: "/services/serviceCard/LightIcon.png",
      alt: "UI/UX Design",
      features: [
        "User-first design approach",
        "Mobile & web experiences",
        "Conversion-driven layouts",
      ],
      
    },
    {
      heading: "Brand<br/>Consulting",
      img: "/services/serviceCard/GrowIcon.png",
      alt: "Brand Consulting",
      features: [
        "Strategic brand positioning",
        "Identity & voice guidelines",
        "Market analysis & insights",
      ],
      
    },
  ];

  return (
    <section
      className="relative w-full flex flex-col items-center justify-center py-20 px-4"
      id="what-we-do"
    >
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center text-white">
        What We Do
      </h2>

      {/* Grid of Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full justify-items-center">
        {services.map((service, i) => (
          <ServiceCard
            key={i}
            heading={service.heading}
            imageSrc={service.img}
            imageAlt={service.alt}
            features={service.features}
          />
        ))}
      </div>
    </section>
  );
};

export default WhatWeDo;
