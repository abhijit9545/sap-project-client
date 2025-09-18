import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 md:py-20 w-full  max-w-6xl ">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/agriculture/Supporting.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-6 leading-snug md:leading-tight">
            Supporting the Backbone of Farming Operations
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            Agricultural machinery operates in some of the most demanding environments imaginable, where heavy loads, abrasive conditions, and continuous operation lead to significant friction and damaging metal-to-metal contact between critical components. 
          </p>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mt-4">
            Our SAP Parts Products are specifically engineered to provide robust solutions for friction management and prevent damaging metal-to-metal contact, designed to withstand these challenges and safeguard vital components in tractors, harvesters, and implements. 
          </p>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mt-4">
            This specialized protection directly translates to increased uptime for machinery, lower maintenance costs due to reduced wear and tear, and ultimately, improved productivity for farmers by ensuring their equipment performs reliably and efficiently in the field.
          </p>
        </div>
      </div>
    </section>
  );
}
