import React from "react";
import Image from "next/image";

const AssemblyLubricants = () => {
  return (
    <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-16 max-w-6xl">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
        
        {/* Text Section */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">
            Approved Assembly Lubricants:
          </h2>
          <p className="text-gray-700 leading-relaxed text-base sm:text-base">
            SAP Parts - Seal-O-Fix Spray / Isopropyl Alcohol*. Follow all the safety
            practices for handling volatile solvents. Do not use any other oil that
            leaves an oil film or does not evaporate.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-1 w-full">
          <div className="relative w-full h-32 sm:h-36 md:h-40 lg:h-44">
            <Image
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
              alt="Approved Assembly Lubricants"
              fill
              className="rounded-lg object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AssemblyLubricants;
