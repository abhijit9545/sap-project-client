'use client';
import React from 'react';
import Image from 'next/image';

export default function Innovation() {
  return (
    <section className="bg-[#D9D9D9]/30 py-16 sm:py-20 w-full px-4 flex justify-center  max-w-6xl">
      <div className="w-full max-w-6xl">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] text-center mb-3 sm:mb-4">
          Innovation
        </h2>
        <p className="text-[#363636] text-center text-sm sm:text-base max-w-3xl mx-auto mb-8 sm:mb-12">
          Innovation is the USP of SAP Parts. Moreover, it is our core value and we intend to proactively employ an innovative thinking culture in all our operations.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 justify-center items-stretch">
          
          {/* Process Innovation */}
          <div className="bg-blue-900 rounded-lg shadow-md p-4 sm:p-6 flex flex-col justify-between items-center mx-auto w-full max-w-sm min-h-[460px] group">
            <div className="w-full h-36 sm:h-40 overflow-hidden rounded-md mb-4 shadow-md">
              <Image
                src="/assets/home/mechanical face.jpg"
                alt="mechanical face"
                width={320}
                height={160}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
              />
            </div>
            <div className="flex-1 flex flex-col justify-start text-center px-2">
              <h3 className="text-white text-xl sm:text-2xl font-bold mb-2">
                Process Innovation
              </h3>
              <p className="text-white text-sm sm:text-base mb-4">
                Mechanical Face Seals are specifically engineered for rotating applications in extremely arduous environments where they withstand severe wear and prevent ingress of harsh and abrasive external media.
              </p>
            </div>
            <button className="bg-[#facc48] hover:bg-white hover:text-[#363636] text-[#363636] font-semibold px-4 sm:px-5 py-2 text-sm rounded mt-4 transition duration-300">
              Know More
            </button>
          </div>

          {/* Product Innovation */}
          <div className="bg-[#0E509E] rounded-lg shadow-md p-4 sm:p-6 flex flex-col justify-between items-center mx-auto w-full max-w-sm min-h-[460px] group">
            <div className="w-full h-36 sm:h-40 overflow-hidden rounded-md mb-4 shadow-md">
              <Image
                src="/assets/home/product innovation.jpg"
                alt="product innovation"
                width={320}
                height={160}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
              />
            </div>
            <div className="flex-1 flex flex-col justify-start text-center px-2">
              <h3 className="text-white text-xl sm:text-2xl font-bold mb-2">
                Product Innovation
              </h3>
              <p className="text-white text-sm sm:text-base mb-4">
                Mechanical Face Seals are specifically engineered for rotating applications in extremely arduous environments where they withstand severe wear and prevent ingress of harsh and abrasive external media.
              </p>
            </div>
            <button className="bg-[#facc48] hover:bg-white hover:text-[#363636] text-[#363636] font-semibold px-4 sm:px-5 py-2 text-sm rounded mt-4 transition duration-300">
              Know More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
