import React from "react";
import Image from "next/image";

const SealInstallation = () => {
  return (
    <section className="w-full bg-white  px-4 py-10 sm:px-6 lg:px-16 space-y-10 max-w-6xl">
      
      {/* SAP Parts Seal Installation Tool */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* Text */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">
            SAP Parts Seal Installation Tool:
          </h2>
          <p className="text-gray-700 leading-relaxed text-base sm:text-base">
            Below is how the Seal installation tool looks like. It consists of a circular
            bracket type polyamide ring with steel clamping arrangement and check nut, 
            that holds the seal with O-Ring in the special groove made at the face of 
            bracket ring and pushes the O–ring in the housing groove.
          </p>
        </div>
        
      </div>

      {/* Duo Cone Seal Installation Process */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
        {/* Text */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">
            Duo Cone Seal Installation Process:
          </h2>
          <p className="text-gray-700 leading-relaxed text-base sm:text-base">
            It is always recommended the Duo Cone / Metal Face Float Seals must be
            installed using proper Installation Tool only.
          </p>
        </div>

        {/* Image */}
        <div className="flex-1 w-full">
          <div className="relative w-full h-32 sm:h-36 md:h-40 lg:h-44">
            <Image
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png" // Replace with your actual image path
              alt="Duo Cone Seal Installation"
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

export default SealInstallation;
