import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 px-4 w-full  max-w-6xl ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[250px] sm:h-[350px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/mining/Mining1.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left md:pr-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 sm:mb-6 leading-snug md:leading-tight">
            Powering Performance in Harsh Mining Environments
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            The mining industry operates under exceptionally extreme conditions, characterized by massive heavy loads, pervasive abrasive dust and slurries, and continuous, grueling operation, all of which demand superior solutions for friction control and the efficient metal-to-metal contact. Our SAP parts are specifically engineered for unparalleled durability and performance in essential mining machinery. This includes surface equipment like giant mining haul trucks and excavators, as well as specialized underground mining equipment such as load-haul-dump (LHD) machines, underground mining trucks, continuous miners, and drilling jumbos. By withstanding these incredibly harsh realities, our components ensure crucial operational continuity, significantly reduce costly breakdowns, and directly enhance safety in these challenging mining environments, contributing to consistent productivity and asset longevity.
          </p>
        </div>
      </div>
    </section>
  );
}
