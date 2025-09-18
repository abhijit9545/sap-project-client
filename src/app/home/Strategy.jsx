'use client';
import React from 'react';
import Image from 'next/image';

export default function Strategy() {
  return (
    <section className="bg-white py-20 w-full max-w-6xl px-4 -mt-10 flex justify-center">
      <div className="w-full max-w-6xl px-4 flex flex-col lg:flex-row gap-12">
        {/* Left Images */}
        <div className="flex flex-col w-full lg:w-[40%] gap-6">
          {/* Image 1 */}
          <div className="w-[200px] h-[400px] ml-2 -mt-7 rounded-lg shadow-md overflow-hidden group">
            <Image
              src="/assets/home/strategy1.jpg"
              alt="Strategy Image 1"
              width={200}
              height={400}
              className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>

          {/* Image 2 */}
          <div className="w-[200px] h-[400px] ml-60 -mt-78 rounded-lg shadow-md overflow-hidden group">
            <Image
              src="/assets/home/strategy2.jpg"
              alt="Strategy Image 2"
              width={200}
              height={400}
              className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-[60%]">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E509E] mb-4 text-center lg:text-left lg:ml-40">
            Our Strategy
          </h2>
          <p className="text-sm sm:text-base text-[#363636] mb-8 max-w-xl">
            This handy tool helps you create dummy text for all your layout needs. We are gradually adding new
          </p>

          <div className="space-y-6">
            {[
              'Engineering Excellence',
              'Customer-Centric Innovation',
              'Sustainability & Longevity',
              'Global Support, Local Commitment',
            ].map((item) => (
              <div key={item} className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-[#0E509E] font-bold">{item}</span>
                <div className="bg-[#facc48] p-2 sm:p-3 cursor-pointer transition-all duration-300 transform hover:bg-[#0E509E] hover:scale-110 rounded">
                  <span className="text-base sm:text-xl text-[#363636] transition duration-300 hover:text-white">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Know More Button */}
          <button className="mt-6 bg-[#facc48] text-[#363636] font-medium py-2 px-6 sm:px-8 text-sm sm:text-base rounded-md transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:bg-[#0E509E] hover:text-white">
            Know More
          </button>
        </div>
      </div>
    </section>
  );
}
