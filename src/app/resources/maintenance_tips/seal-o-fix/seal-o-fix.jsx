import React from "react";
import Image from "next/image";

const SealOFix = () => {
  const directions = [
    "Before Cleansing the Sealing Surface, be sure that all surfaces are cool to touch.",
    "Do not apply in direct sunlight or if air temperature is above 100 F.",
    "Use Eye Protection Glass and Face Mask while applying.",
    "Apply SAP Seal-O-Fix-Spray on Housing Surface.",
    "Immediately assemble Seal with Fixture Provided.",
    "Do not Use any other Oil For Seal Fitment in Housings.",
  ];

  const storage = [
    "SAP Seal-O-Fix, shall be ideally stored in a cool, dry location in containers at a temperature between 8 and 49 C (46 and 120F).",
    "Optimal storage is at the lower end of this range.",
    "Do not inhale.",
  ];

  // Reusable bullet icon
  const BulletIcon = () => (
    <span className="inline-flex items-center justify-center w-5 h-5 min-w-[20px] rounded-full border-2 border-black bg-white text-black mr-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="w-3 h-3"
      >
        <path
          fillRule="evenodd"
          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 01.083 1.32l-.083.094-6 6a1 1 0 01-1.497-1.32l.083-.094L14.585 11H3a1 1 0 01-.117-1.993L3 9h11.585l-4.292-4.293a1 1 0 01-.083-1.32l.083-.094z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );

  return (
    <div className="max-w-6xl  px-4 py-10 sm:px-6 lg:px-16  p-6 flex flex-col md:flex-row gap-10">
      {/* Text Content */}
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold text-[#0E509E] mb-6">Seal-O-Fix</h1>

        {/* Directions */}
        <h2 className="text-2xl font-bold mb-4">Directions For Use:</h2>
        <ul className="space-y-1">
          {directions.map((item, index) => (
            <li key={index} className="flex items-center text-base leading-relaxed">
              <BulletIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Storage */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Storage</h2>
        <ul className="space-y-3">
          {storage.map((item, index) => (
            <li key={index} className="flex items-center text-base leading-relaxed">
              <BulletIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Image */}
      <div className="md:w-1/2 flex justify-center items-start">
  <Image
    src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
    alt="Seal-O-Fix"
    className="rounded-lg object-cover w-full max-w-[500px] h-[500px] md:h-[600px]"
    width={500}
    height={600} // Updated height for better proportion
  />
</div>

    </div>
  );
};

export default SealOFix;
