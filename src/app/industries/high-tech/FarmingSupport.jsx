import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 md:py-20 w-full max-w-6xl">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10 w-full">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/high-tech/Hi-Tech1.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 md:mb-6 leading-snug md:leading-tight">
            Supporting Innovation with Precision Engineering
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            In the precision-driven hi-tech industry, where even microscopic friction and 
            metal-to-metal contact can significantly impact performance, SAP parts provide 
            advanced solutions for ultra-smooth operation and minimal wear. From semiconductor 
            manufacturing to other sensitive and high-performance equipment, our components 
            are designed with exacting tolerances to ensure the reliability, precision, and 
            longevity of vital systems.
          </p>
        </div>
      </div>
    </section>
  );
}
