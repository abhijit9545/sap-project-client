import React from "react";
import Image from "next/image";

const SealDoAndDonts = () => {
  const doNotList = [
    "Never use Rubber O–Rings with blow holes/damages.",
    "Never allow sealing surface be dirty, it should be cleaned well before assembly.",
    "Never try hammering on sealing surface and never use sharp tools to locate O–Rings.",
  ];

  const doList = [
    "Clean the sealing surface thoroughly before installation.",
    "Use Seal–O–Fix Spray.",
    "Check for sealing edge free from dust, dirt, hair, etc.",
    "Always use only lint-free wipes/cloths, never use tissue paper or cotton waste.",
    "While completing the final assembly of the unit, make sure that both seals are in correct housings together.",
    "While completing the final assembly of the unit, make sure that both seals are in correct housings together. High impact can scratch or break the seal components.",
  ];

  const ListSection = ({ items, className }) => (
    <ul className={`space-y-1 text-gray-700 text-sm sm:text-base leading-snug ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="flex items-center justify-center w-4 h-4 rounded-full border-[2.5px] border-black bg-white text-black flex-shrink-0 mt-[2px]">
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
          <span className="flex-1 ml-3">{item}</span>
        </li>
      ))}
    </ul>
  );

  const ImageSection = ({ src, className }) => (
    <div className={`relative ${className || "w-full aspect-video"}`}>
      <Image
        src={src}
        alt="Farmers checking laptop near tractor"
        fill
        className="rounded-md object-cover shadow-md"
      />
    </div>
  );

  return (
    <section className="bg-white py-8 px-4 sm:px-6 lg:px-16 max-w-6xl">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Do Not Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <ListSection items={doNotList} />
          <ImageSection 
            src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png" 
            className="w-full sm:w-3/4 h-30 sm:h-30 md:h-30 mx-auto" 
          />
        </div>

        {/* Do Section - text left, image right, move text up */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <ListSection items={doList} className="-mt-5" />
          </div>
          <div>
            <ImageSection 
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png" 
              className="w-full sm:w-3/4 h-50 sm:h-50 md:h-50 mx-auto object-cover " 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SealDoAndDonts;
