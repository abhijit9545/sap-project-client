// src/components/Healthcare.jsx

import React from "react";

const Healthcare = () => {
  return (
    <div className="px-6 py-16 max-w-6xl">
      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left - Image with Heading */}
        <div className="flex flex-col items-center md:items-start">
          {/* Title + Subtitle */}
          <div className="mb-8 text-left w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] mb-3">
              Healthcare
            </h2>
            <h3 className="text-xl font-semibold text-[#facc48]">
              Health as the Foundation of Progress
            </h3>
          </div>

          {/* Image */}
          <img
            src="/assets/sustainability/healthcare.jpg"
            alt="Healthcare"
            className="
              w-[350px] md:w-[480px] lg:w-[600px]
              h-[260px] md:h-[340px] lg:h-[470px]
              object-cover
              rounded-2xl
              border-4 border-[#facc48]
              shadow-xl
              transition-transform duration-300 hover:scale-105
            "
          />
        </div>

        {/* Right - Text */}
        <div className="text-left flex flex-col justify-start mt-6 md:mt-0">
          <p className="text-base md:text-base text-gray-700 mb-6 leading-relaxed mt-27">
            A healthy society is a strong society. We are committed to improving
            access to healthcare, promoting wellness, and supporting medical
            initiatives that make essential services available to those in need.
          </p>

          <h4 className="font-bold text-base mb-3">Our Initiatives :</h4>
          <ul className="list-disc list-inside space-y-3 text-gray-700 text-base">
            <li>
              <span className="font-semibold">Medical Camps:</span> Organizing
              free health check-ups, eye camps, and vaccination drives in
              underserved areas.
            </li>
            <li>
              <span className="font-semibold">Health Awareness:</span> Promoting
              preventive healthcare through workshops on nutrition, hygiene, and
              fitness.
            </li>
            <li>
              <span className="font-semibold">Support Programs:</span> Assisting
              local hospitals and clinics with resources, equipment, and
              emergency aid.
            </li>
          </ul>

          <h4 className="font-bold text-base mt-8 mb-3">Impact :</h4>
          <p className="text-base md:text-base text-gray-700 leading-relaxed">
            Our healthcare initiatives help reduce medical disparities, raise
            awareness about preventive care, and improve the overall well-being
            of communities, ensuring that progress is not hindered by lack of
            access to health services.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Healthcare;
