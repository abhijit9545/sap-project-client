import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 px-4 w-full  max-w-6xl ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/defence/Defence1.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 sm:mb-6 leading-snug">
            Engineered for Critical Missions
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            In the critical defence industry, where reliability and operational integrity are absolutely paramount, our SAP Parts Products are engineered to control friction. We understand that specialized vehicles, weapon systems, and support equipment demand components that perform flawlessly under extreme stress and diverse conditions. By safeguarding these vital defence assets, our products ensure their readiness and effectiveness, directly contributing to mission success.
          </p>
        </div>
      </div>
    </section>
  );
}
