'use client';
import React from 'react';
import Image from 'next/image';

export default function CompanyHistory() {
  return (
    <section className="bg-white py-12 px-4 flex justify-center max-w-6xl">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-10">

        {/* Left Text Section */}
        <div className="w-full lg:w-2/3 px-4">
          <h2 className="text-4xl sm:text-3xl font-bold text-[#0E509E] mb-6">
            Company History
          </h2>

          {[1, 2, 3].map((_, idx) => (
            <p
              key={idx}
              className="text-gray-700 text-base mb-6 leading-relaxed text-justify"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae eros eget tellus 
              tristique bibendum. Donec rutrum sed sem quis venenatis. Proin viverra risus a eros 
              volutpat tempor. In quis arcu et eros porta lobortis sit amet at magna. Phasellus in 
              libero ut massa volutpat convallis. Morbi ut est nec nulla facilisis condimentum. Sed at 
              sapien eget nunc iaculis dapibus a ac eros. Curabitur aliquam, urna eu fermentum 
              fringilla, nunc urna consequat nisi, non commodo sapien turpis a erat.
            </p>
          ))}
        </div>

        {/* Right Image Section */}
        <div className="relative w-full max-w-[300px] h-[400px] sm:h-[500px] md:h-[550px] lg:h-[650px] mx-auto lg:mx-0 rounded-lg shadow-md overflow-hidden group">
          <Image
            src="/assets/about/strategy1.jpg"
            alt="Strategy Image 1"
            fill
            className="object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-xl"
            quality={100}
            sizes="(max-width: 768px) 100vw, 300px"
            priority
          />
        </div>

      </div>
    </section>
  );
}
