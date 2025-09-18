import React from 'react';
import Image from 'next/image';

const products = [
  { title: 'Mechanical Face Seals', image: '/assets/industries/defence/Mechanical Face Seals3.jpg' },
  { title: 'Bushings', image: '/assets/industries/defence/Bushings3.jpg' },
];

export default function ProductsUsed() {
  return (
    <section className="bg-[#f8f9fc] py-16 w-full max-w-6xl px-4">
      <h2 className="text-center text-4xl font-bold text-[#0E509E] mb-12">
        Products Used
      </h2>

      {/* Centered Two Items */}
      <div className="flex flex-wrap justify-center gap-35">
        {products.map((product, index) => (
          <div
            key={index}
            className="group flex flex-col items-center transform transition-transform duration-500 hover:scale-105"
          >
            <div className="border-2 group-hover:border-4 border-[#FACC48] bg-white rounded-lg overflow-hidden shadow hover:shadow-2xl transition-all duration-500 w-[240px] h-[180px] relative">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
            <div className="mt-3 bg-[#FACC48] text-black text-sm font-semibold px-6 py-2 rounded text-center min-w-[160px]">
              {product.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
