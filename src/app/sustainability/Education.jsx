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
              Education
            </h2>
            <h3 className="text-xl font-semibold text-[#facc48]">
              Shaping Minds, Building Futures
            </h3>
          </div>

          {/* Image */}
          <img
            src="/assets/sustainability/education.jpg"
            alt="Education"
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
            We believe education is the most powerful tool for empowerment. By investing in
education, we aim to create opportunities, uplift underprivileged communities, and nurture
the next generation of leaders and innovators.
          </p>

          <h4 className="font-bold text-base mb-3">Our Initiatives :</h4>
          <ul className="list-disc list-inside space-y-3 text-gray-700 text-base">
            <li>
              <span className="font-semibold">Scholarships & Support: </span> Providing financial assistance, books, and resources to students
from disadvantaged backgrounds
            </li>
            <li>
              <span className="font-semibold">Skill Development:</span>  Organizing training and vocational programs to equip youth with
employable skills
            </li>
            <li>
              <span className="font-semibold">School Partnerships:</span>  Supporting local schools with infrastructure, technology, and
learning materials to improve the quality of education.
            </li>
          </ul>

          <h4 className="font-bold text-base mt-8 mb-3">Impact :</h4>
          <p className="text-base md:text-base text-gray-700 leading-relaxed">
            Education opens doors to brighter futures. Through our efforts, we help children dream
bigger, encourage young adults to become self-reliant, and support families in breaking the
cycle of poverty.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Healthcare;
