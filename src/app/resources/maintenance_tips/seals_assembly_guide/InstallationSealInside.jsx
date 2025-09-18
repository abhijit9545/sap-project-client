import React from "react";
import Image from "next/image";

const SealInstallationInsideHousing = () => {
  return (
    <section className="bg-white py-8 px-4 sm:px-6 lg:px-16 max-w-6xl">
      <div className="max-w-6xl  grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Text Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4 sm:text-2xl leading-snug">
            Installation of Seal inside the Housing Groove:
          </h2>
          <ol className="list-decimal pl-5 space-y-1 text-gray-700 leading-relaxed text-base sm:text-base">
            <li>
              For installation of Seal, arrange a cleaned Seal & cleaned, wiped housing. Put the Seal on the Housing.
            </li>
            <li>
              Hold the O-Ring in the Fixture and form the tool guide assembly as explained above.
            </li>
            <li>
              Hold the Seal and O-Ring firmly and see O-Ring is not twisted. Locate the seal & tool on groove opening.
            </li>
            <li>
              Press the fixture with even load on the Guide Plate, and experience the O-Ring insertion jerk inside the housing.
              <br />
              Small Rings can be manually fixed, for big rings apply even and gentle pressure around the rim of guide plate using a wooden mallet.
            </li>
          </ol>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-30 sm:h-30 md:h-36 lg:h-64 rounded-md shadow-lg object-cover -mt-25">
          <Image
            src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png" // Replace with your image path
            alt="Farmers inspecting work"
            fill
            className="rounded-md object-cover shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default SealInstallationInsideHousing;
