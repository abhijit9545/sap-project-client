'use client';
import React from 'react';
import Image from 'next/image';

export default function GlobalReach() {
  return (
    <section className="bg-white w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 -mt-10  max-w-6xl">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0E509E] mb-4">
          Global Reach
        </h2>

        {/* Description */}
        <p className="text-[#363636] text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mb-8 sm:mb-10">
          Innovation is the USP of SAP Parts. Moreover, it is our core value and we intend to proactively employ
          innovative thinking culture in all our operations.
        </p>

        {/* Responsive Image */}
        <div className="w-full max-w-5xl relative aspect-[16/9]">
          <Image
            src="/assets/home/map.jpg"
            alt="Global Reach Map"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1000px"
            className="object-contain rounded-md"
            priority
          />
        </div>
      </div>
    </section>
  );
}
