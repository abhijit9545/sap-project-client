import React from "react";
import Image from "next/image";

const applications = [
  {
    title: "Construction & Mining Equipment",
    description: [
      "Seals for axle, roller, transmission, and cabin applications exposed to sand, grit, mud, and dust",
    ],
    icon: "/assets/product/mechanical_face/construction.jpg",
  },
  {
    title: "Agricultural Machinery",
    description: [
      "Used in rotating joints, undercarriage, and PTO systems where lubricant and debris ingress resistance is critical",
    ],
    icon: "/assets/product/mechanical_face/agriculture.jpg",
  },
  {
    title: "Industrial & Heavy Engineering",
    description: [
      "Heavy axle and shaft sealing under extreme contamination, vibration, and load",
    ],
    icon: "/assets/product/mechanical_face/defence.jpg",
  },
];

export default function ApplicationsSection() {
  return (
    <section className="bg-white py-16 md:py-20 w-full max-w-6xl">
      {/* Heading */}
      <div className="text-center px-4 md:px-8 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] leading-snug">
          Applications & Industry Use Cases
        </h2>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6 max-w-6xl mx-auto px-4 md:px-8">
        {applications.map((app, index) => (
          <div
            key={index}
            className={`rounded-xl p-6 sm:p-8 min-h-[260px] flex flex-col items-center text-center 
              bg-white text-black shadow-md hover:shadow-xl cursor-pointer
              transform transition-all duration-300 hover:bg-[#0E509E] hover:text-white
              ${index === 0 || index === 2 ? "lg:ml-3" : ""}
            `}
          >
            <Image
              src={app.icon}
              alt={app.title}
              width={64}
              height={64}
              className="w-14 h-14 object-contain"
            />
            <h3 className="text-xl md:text-2xl font-semibold mt-4">
              {app.title}
            </h3>

            <div className="h-[2px] w-12 bg-[#FACC48] my-3" />

            <ul className="space-y-3 text-base md:text-lg mt-2">
              {app.description.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
