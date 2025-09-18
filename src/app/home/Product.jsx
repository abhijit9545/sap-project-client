'use client';
import React from 'react';
import Image from 'next/image';

export default function Product() {
  return (
    <section className="bg-[#D9D9D9]/30 py-16 sm:py-20 w-full px-4 flex justify-center  max-w-6xl ">
      <div className="w-full max-w-7xl text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E509E] mb-4">
          Our Products
        </h2>
        <p className="text-[#363636] mb-10 sm:mb-12 max-w-4xl mx-auto text-sm sm:text-base leading-relaxed">
          We are a Manufacturer, Designer and Supplier of technologically enriched and specially
          designed Mechanical Face Seal/ Floating Seals and Special surface treated Products for
          Construction, Mining, Defence, Transmission, and Agriculture Equipments.
        </p>

        {/* Product Cards Grid */}
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
          {/* Card 1 */}
          <div className="relative w-full max-w-[300px] h-[260px] sm:h-[280px] overflow-hidden rounded-lg shadow-md bg-white text-[#363636] group transition duration-300">
            <div className="absolute inset-0 z-0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500">
              <Image
                src="/assets/home/mechanical face.jpg"
                alt="Mechanical Face Seals"
                fill
                className="object-cover opacity-70"
              />
            </div>
            <div className="relative z-10 flex flex-col p-4 group-hover:text-white transition duration-300 h-full">
              <h3 className="text-base sm:text-lg font-bold mb-2 text-left">Mechanical Face Seals</h3>
              <div className="flex-grow flex items-center justify-start text-left">
                <p className="text-xs sm:text-sm max-w-[220px]">
                  This handy tool helps you create dummy text for all your layout needs.
                </p>
              </div>
              <div className="mt-auto flex justify-start">
                <button className="bg-[#facc48] hover:bg-[#0E509E] hover:text-white text-[#363636] font-bold px-3 sm:px-4 py-2 text-xs sm:text-sm rounded transition duration-300">
                  Know More
                </button>
              </div>
            </div>
          </div>

          {/* Other Product Cards */}
          {[
            { title: 'Bushings', img: '/assets/home/bushing.webp' },
            { title: 'Sintered Products', img: '/assets/home/sintered-products.jpg' },
            { title: 'Pump & Valves Components', img: '/assets/home/pump.jpg' },
            { title: 'SAP Hub Bearings', img: '/assets/home/hub-bearing.jpg' },
            { title: 'Precision Components', img: '/assets/home/Precision.webp' },
          ].map((product, idx) => (
            <div
              key={idx}
              className="relative w-full max-w-[300px] h-[260px] sm:h-[280px] overflow-hidden rounded-lg shadow-md bg-white text-[#363636] group transition duration-300"
            >
              <div className="absolute inset-0 z-0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500">
                <Image
                  src={product.img}
                  alt={product.title}
                  fill
                  className="object-cover opacity-70"
                />
              </div>
              <div className="relative z-10 flex flex-col p-4 group-hover:text-white transition duration-300 h-full">
                <h3 className="text-base sm:text-lg font-bold mb-2 text-left">{product.title}</h3>
                <div className="flex-grow flex items-center justify-start text-left">
                  <p className="text-xs sm:text-sm max-w-[220px]">
                    This handy tool helps you create dummy text for all your layout needs.
                  </p>
                </div>
                <div className="mt-auto flex justify-start">
                  <button className="bg-[#facc48] hover:bg-[#0E509E] hover:text-white text-[#363636] font-bold px-3 sm:px-4 py-2 text-xs sm:text-sm rounded transition duration-300">
                    Know More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
