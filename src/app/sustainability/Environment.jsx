// src/components/Community.jsx

import React from "react";

const Community = () => {
  return (
    <div className="px-6 py-12 max-w-6xl">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] mb-2 text-right">
        Environment
      </h2>
      <h3 className="text-xl font-semibold text-[#facc48] mb-8 text-right">
        Protecting Today, Preserving Tomorrow
      </h3>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left - Text */}
        <div className="text-left">
          <p className="text-base md:text-base text-gray-700 mb-6">
            We understand that our planet s resources are precious and limited. At Sapparts, we
integrate eco-conscious practices into our operations and extend our responsibility beyond
our facilities to contribute to a greener tomorrow
          </p>

          <h4 className="font-bold text-base mb-2">Our Initiatives :</h4>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>
              <span className="font-semibold">Tree Plantation Drives:</span>Supporting afforestation projects and green belt development in
local communities
            </li>
            <li>
              <span className="font-semibold">Sustainable Practices:</span>{" "}
               Reducing energy use, managing waste responsibly, and
encouraging recycling within our operations
            </li>
            <li>
              <span className="font-semibold">Awareness Campaigns:</span>{" "}
               Educating communities and employees on environmental
conservation and eco-friendly practices.
            </li>
          </ul>

          <h4 className="font-bold text-lg mt-6 mb-2">Impact :</h4>
          <p className="text-base md:text-base text-gray-700">
            By reducing our carbon footprint and promoting green practices, we create healthier
ecosystems and contribute to long-term sustainability for future generations.
          </p>
        </div>

        {/* Right - Image */}
        <div>
          <img
            src="/assets/sustainability/environment.jpg"
            alt="Environment"
            className="
              w-[350px] md:w-[480px] lg:w-[600px]
              h-[260px] md:h-[340px] lg:h-[430px]
              object-cover
              rounded-2xl
              border-4 border-[#facc48]
              shadow-xl
              transition-transform duration-300 hover:scale-105
            "
          />
        </div>
      </div>
    </div>
  );
};

export default Community;
