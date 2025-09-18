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
    <section className="bg-white py-20 w-full max-w-6xl px-4 md:px-10">
      <div className="text-center w-full max-w-6xl px-4 mb-12 ">
        <h2 className="text-4xl md:text-4xl font-bold text-[#0E509E]">
          Applications & Industry Use Cases
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-14 gap-x-10 max-w-6xl mx-auto">
        {applications.map((app, index) => (
          <div
            key={index}
            className={`rounded-lg p-6 min-h-[280px] cursor-pointer transform transition-all duration-300 
              bg-white text-black hover:bg-[#0E509E] hover:text-white shadow-md hover:shadow-xl
              ${(index === 0 || index === 2) ? "md:ml-5" : ""}
            `}
          >
            <div className="flex flex-col items-center gap-4">
              <Image
                src={app.icon}
                alt={app.title}
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <h3 className="text-2xl font-semibold text-center">
                {app.title}
              </h3>
              <div className="h-[2px] w-10 bg-[#FACC48] my-2" />
              
              {/* ⬇️ Updated with margin-top */}
              <ul className="text-center space-y-1 text-lg mt-1">
                {app.description.map((line, i) => (
                  <li className="mt-5" key={i}>{line}</li>
                ))}
              </ul>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
