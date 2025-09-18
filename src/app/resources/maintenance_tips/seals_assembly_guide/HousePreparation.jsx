import React from "react";
import Image from "next/image"; // Use <img> if not in Next.js

const HousingPreparation = () => {
  const textContent = `The housing components which contact the rubber toric rings (3 and 4 a) must be free from foreign particles, etc before installing the seal. This should be done using a lint free wipe and a non-petroleum based solvent especially SAP Parts Seal-O-Fix Spray.

Dry with a clean wipe. Remove any foreign material from the rubber torics (2), the ramps (7) and the lips (8) of both seal rings.

Place the rubber torics on the metal seal ring at the bottom of the seal ring ramp and against the bottom of the seal ring ramp and against the retaining lip.

Make sure the O-Rings remain straight on the rim and not squeezed or twisted as it may lead to improper installation of the float seal.`;

  const images = [
    "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
    "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
  ];

  return (
    <div className=" px-4 py-10 sm:px-6 lg:px-16 max-w-6xl">
      <div className="flex flex-col lg:flex-row items-start gap-6">
        
        {/* Text Section */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">Housing Preparation:</h2>
          {textContent.split("\n").map(
            (para, i) =>
              para.trim() && (
                <p
                  key={i}
                  className="mb-4 text-gray-700 leading-relaxed text-base sm:text-base"
                >
                  {para}
                </p>
              )
          )}
        </div>

        {/* Images Section */}
        <div className="flex-1 flex flex-col gap-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative w-full h-32 sm:h-36 md:h-40 lg:h-44"
            >
              <Image
                src={img}
                alt={`Housing Preparation Image ${idx + 1}`}
                fill
                className="rounded-lg object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HousingPreparation;
