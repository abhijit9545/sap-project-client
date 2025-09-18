import React from "react";
import Image from "next/image";

export default function ApplicationsRota() {
  return (
    <section className="bg-white py-10 px-4 max-w-6xl ">

      {[
        {
          title: "Application Of Mechanical Face Seals:",
          text: "Rotavators become the most sophisticated machines in their category. With the rotor bearing units protected with mechanical face seals, they have a longer life — often 2 or 3 times longer than systems with plain oil seals.",
          imgAlt: "Application of Mechanical Face Seals"
        },
        {
          title: "Application Of Working Principle:",
          text: "In this application, one of the metal seals is always stationary while the other rotates with the roller. Friction on the lapped faces transmits the load, retaining oil inside a small cavity. The flat portion of the seal wears from the outer diameter inward until it reaches the spherical radius.",
          imgAlt: "Application of Working Principle"
        },
        {
          title: "Application Of Mechanical Face Seals:",
          text: "Rotavators become the most sophisticated machines in their category. The rotor bearing units are protected with mechanical face seals, giving them a life span 2 or 3 times longer than the normal system with plain oil seals.",
          imgAlt: "Application of Mechanical Face Seals Again"
        },
        {
          title: "Application Of Assembly:",
          text: "The centre rotor bearings are enclosed in an oil bath and the support axle and its bearings are sealed with metal face seals.",
          imgAlt: "Application of Assembly"
        },
      ].map((section, idx) => (
        <div
          key={idx}
          className="mb-12 flex flex-col md:flex-row items-start gap-8 px-4 py-10 sm:px-6 lg:px-16"
        >
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
            <p className="text-gray-700 leading-relaxed">{section.text}</p>
          </div>
          <div className="flex-1 flex justify-center w-full md:w-auto">
            <Image
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
              alt={section.imgAlt}
              width={800}
              height={600}
              className="rounded-lg shadow-lg object-cover w-full max-w-[500px] h-auto"
            />
          </div>
        </div>
      ))}

      {/* Mechanical Face Seal Features */}
      <div className="mb-12 flex flex-col gap-4 px-4 py-10 sm:px-6 lg:px-16">
        <h2 className="text-2xl font-bold">Mechanical Face Seal Features:</h2>
        <ul className="list-none space-y-1 text-gray-700">
          {[
            "Corrosion Resistant.",
            "Precision lapped Rings.",
            "Minimum face load variations.",
            "Special Seal and O-ring materials.",
            "Long Life - Warranted.",
            "Self-renewing sealing surfaces.",
            "Heavy Duty Applications.",
          ].map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="flex items-center justify-center flex-shrink-0 w-5 h-5 rounded-full border-2 border-black bg-white text-black">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-3 h-3"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 01.083 1.32l-.083.094-6 6a1 1 0 01-1.497-1.32l.083-.094L14.585 11H3a1 1 0 01-.117-1.993L3 9h11.585l-4.292-4.293a1 1 0 01-.083-1.32l.083-.094z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
