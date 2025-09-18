import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 sm:py-20 w-full  max-w-6xl ">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/construction/Construction1.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 sm:mb-6 leading-snug sm:leading-tight">
            Engineered for Extreme Demands
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            Construction equipment operates in exceptionally demanding environments, where heavy loads, constant motion, and exposure to abrasive materials pose immense challenges. In such conditions, effective friction management and the effective management of metal-to-metal contact are absolutely crucial for operational integrity. Our products are specifically developed to endure these harsh realities, significantly extending the lifespan of vital machinery like excavators, bulldozers, and cranes. This enhanced durability directly translates to minimized downtime for construction projects and ultimately maximizes overall project efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}
