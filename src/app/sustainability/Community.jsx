// src/components/Community.jsx

import React from "react";

const Community = () => {
  return (
    <div className="px-6 py-12 max-w-6xl">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] mb-2 text-right">
        Community
      </h2>
      <h3 className="text-xl font-semibold text-[#facc48] mb-8 text-right">
        Empowering Communities, Enriching Lives
      </h3>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left - Text */}
        <div className="text-left">
          <p className="text-base md:text-base text-gray-700 mb-6">
            We believe in giving back to the communities that support us. Beyond
            business, we focus on improving quality of life, fostering
            inclusion, and creating opportunities for growth within the
            neighborhoods we operate.
          </p>

          <h4 className="font-bold text-base mb-2">Our Initiatives :</h4>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>
              <span className="font-semibold">Livelihood Support:</span> Helping
              women, youth, and marginalized groups with training and
              income-generating opportunities.
            </li>
            <li>
              <span className="font-semibold">Infrastructure Development:</span>{" "}
              Supporting projects such as clean drinking water systems,
              sanitation facilities, and community centers.
            </li>
            <li>
              <span className="font-semibold">Cultural Engagement:</span>{" "}
              Encouraging local arts, sports, and traditions to promote unity
              and cultural pride.
            </li>
          </ul>

          <h4 className="font-bold text-lg mt-6 mb-2">Impact :</h4>
          <p className="text-base md:text-base text-gray-700">
            By empowering communities, we create an environment where
            individuals feel supported, included, and capable of building better
            lives for themselves and their families.
          </p>
        </div>

        {/* Right - Image */}
        <div>
          <img
            src="/assets/sustainability/community.jpg"
            alt="Community"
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
