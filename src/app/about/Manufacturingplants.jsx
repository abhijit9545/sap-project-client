import React from 'react';
import Image from 'next/image';

export default function ManufacturingPlants() {
  return (
    <section className="relative bg-white py-12 w-full px-4 flex flex-col items-center overflow-hidden max-w-6xl ">
      <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-12 z-10">
        Manufacturing Plants
      </h2>

      {/* Background India Map */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/assets/about/india_map.jpg"
          alt="India Map"
          fill
          className="object-contain opacity-5"
          priority
        />
      </div>

      {/* Card Container */}
      <div className="relative z-10 flex flex-col md:flex-row justify-center items-center md:justify-between gap-8 w-full">

        {/* Pune Plant Card */}
        <div className="bg-[#D9D9D9]/30 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden w-full max-w-xs">
          <div className="h-48 w-full relative group">
            <Image
              src="/assets/about/pune_image.jpg"
              alt="Pune Plant"
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>
          <div className="p-4 bg-[#D9D9D9]/30 space-y-2 text-[#363636] text-left text-sm">
            <p><span className="font-bold">Location:</span> Pune</p>
            <p><span className="font-bold">Products:</span> Mechanical Face Seals & PM Sintered Parts</p>
            <p><span className="font-bold">Key Processes:</span> Centrifugal Casting, Machining, Lapping, Elastomer Molding</p>
            <p>
              <span className="font-bold">Facility:</span> Area: 2.5 Acres<br />
              Built-up: 80,000 Sqft.
            </p>
          </div>
        </div>

        {/* Solapur Plant Card */}
        <div className="bg-[#D9D9D9]/30 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden w-full max-w-xs">
          <div className="h-48 w-full relative group">
            <Image
              src="/assets/about/solapur_image.jpg"
              alt="Solapur Plant"
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>
          <div className="p-4 bg-[#D9D9D9]/30 space-y-2 text-[#363636] text-left text-sm">
            <p><span className="font-bold">Location:</span> Solapur</p>
            <p><span className="font-bold">Products:</span> Agri Hubs, Bushings, Precision Parts</p>
            <p><span className="font-bold">Key Processes:</span> SQF-nitriding, Carburizing, Grinding, Machining</p>
            <p>
              <span className="font-bold">Facility:</span> Area: 65 Acres<br />
              Built-up: 100,000 Sqft.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
