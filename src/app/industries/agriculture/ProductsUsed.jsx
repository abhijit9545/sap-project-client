import React from 'react';
import Image from 'next/image';

const products = [
  { title: 'Mechanical Face Seals', image: '/assets/industries/agriculture/product1.png' },
  { title: 'Bushings', image: '/assets/industries/agriculture/product2.png' },
  { title: 'Sintered Products', image: '/assets/industries/agriculture/product3.png' },
  { title: 'SAP Hub Bearings', image: '/assets/industries/agriculture/product4.jpg' },
  { title: 'Precision Components', image: '/assets/industries/agriculture/product5.png' },
];

export default function ProductsUsed() {
  return (
    <section className="bg-[#f8f9fc] py-12 sm:py-16 w-full px-4  max-w-6xl ">
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-8 sm:mb-12">
        Products Used
      </h2>

      {/* First Row: 3 Items */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
        {products.slice(0, 3).map((product, index) => (
          <div
            key={index}
            className="group flex flex-col items-center transform transition-transform duration-500 hover:scale-105"
          >
            <div className="border-2 group-hover:border-4 border-[#FACC48] bg-white rounded-lg overflow-hidden shadow hover:shadow-2xl transition-all duration-500 w-[220px] sm:w-[240px] h-[160px] sm:h-[180px] relative">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
            <div className="mt-3 bg-[#FACC48] text-black text-xs sm:text-sm font-semibold px-4 sm:px-6 py-2 rounded text-center min-w-[140px] sm:min-w-[160px]">
              {product.title}
            </div>
          </div>
        ))}
      </div>

      {/* Second Row: 2 Items Centered */}
      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-10">
        {products.slice(3).map((product, index) => (
          <div
            key={index}
            className="group flex flex-col items-center transform transition-transform duration-500 hover:scale-105"
          >
            <div className="border-2 group-hover:border-4 border-[#FACC48] bg-white rounded-lg overflow-hidden shadow hover:shadow-2xl transition-all duration-500 w-[220px] sm:w-[240px] h-[160px] sm:h-[180px] relative">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
            <div className="mt-3 bg-[#FACC48] text-black text-xs sm:text-sm font-semibold px-4 sm:px-6 py-2 rounded text-center min-w-[140px] sm:min-w-[160px]">
              {product.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
