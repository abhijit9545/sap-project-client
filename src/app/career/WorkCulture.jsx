'use client';
import React from 'react';
import Image from 'next/image';

export default function WorkCulture() {
  return (
    <section className="bg-white py-12 w-full px-4 sm:px-6 -mt-10 flex justify-center max-w-6xl ">
      <div className="w-full flex flex-col lg:flex-row gap-12">

        {/* Left Images */}
        <div className="flex flex-col w-full lg:w-2/5 gap-6 items-center lg:items-start relative">

          {/* First Image */}
          <div className="w-[200px] sm:w-[220px] h-[400px] sm:h-[450px] rounded-lg shadow-md overflow-hidden group">
            <Image
              src="/assets/career/WorkCulture1.png"
              alt="Work Culture 1"
              width={220}
              height={450}
              className="w-full h-full object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>

          {/* Second Image */}
          <div className="w-[200px] sm:w-[220px] h-[400px] sm:h-[450px] rounded-lg shadow-md overflow-hidden -mt-32 sm:-mt-48 lg:-mt-64 ml-0 sm:ml-20 lg:ml-60 group">
            <Image
              src="/assets/career/WorkCulture2.png"
              alt="Work Culture 2"
              width={220}
              height={450}
              className="w-full h-full object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-3/5 flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E509E] mb-4 text-center lg:text-left">
            Work Culture
          </h2>
          <p className="text-sm sm:text-base text-[#363636] mb-8 max-w-xl mx-auto lg:mx-0">
            This handy tool helps you create dummy text for all your layout needs. We are gradually adding new
          </p>

          <div className="space-y-6 sm:space-y-8 md:space-y-10">
            {[
              'Quality-Driven Environment',
              'Collaborative Teamwork',
              'Continuous Improvement',
              'Employee Skill Development',
              'Safety & Accountability',
            ].map((item) => (
              <div
                key={item}
                className="text-base sm:text-xl md:text-2xl text-[#0E509E] font-normal text-center lg:text-left"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
