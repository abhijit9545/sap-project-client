import React from "react";
import Image from "next/image";

export default function SealForRotovator() {
  const qualityPoints = [
    "Speciality Quality Instrumentation.",
    "Surface Roughness Testing.",
    "Hardness Testing.",
    "Microscopic Image Analyzing.",
    "Surface Finish Testing.",
    "Seal Flatness Testing.",
    "Oil Leakage Testing.",
    "Endurance Testing & Validation.",
    "Accelerated Seal life Test Rig.",
    "Seal Face Load estimation M/c.",
  ];

  const featurePoints = [
    "Corrosion Resistant.",
    "Precision lapped Rings.",
    "Minimum face load variations.",
    "Special Seal and O - ring materials.",
    "Long Life - Warranted.",
    "Self-renewing sealing surfaces.",
    "Heavy Duty Applications.",
  ];

  return (
    <section className="w-full bg-white py-10 px-4 max-w-6xl">
      <div className="flex flex-col md:flex-row items-start gap-8 max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-16">
        
        {/* Left Text Section */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E]">
            Seal For Rotovator
          </h2>
          <p className="text-lg font-bold text-[#FACC48] mt-2">
            Precision Engineered, High Quality & Heavy Duty Seals
          </p>
          <p className="text-2xl font-bold text-[#FACC48] mt-2">
            SAP Parts Heavy Duty Seals are manufactured in the state of the art facility.
          </p>

          {/* Quality Assurance */}
          <h3 className="text-2xl font-bold text-black mt-6">
            Quality Assurance:
          </h3>
          <ul className="mt-4 space-y-1 text-black">
            {qualityPoints.map((item, index) => (
              <li key={index} className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex items-center justify-center flex-shrink-0 w-5 h-5 rounded-full border-2 border-black bg-white text-black mt-0.5">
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
                  <span className="flex-1 leading-relaxed">{item}</span>
                </div>

                {index === qualityPoints.length - 1 && (
                  <div className="flex flex-row mt-2 ml-10">
                    <Image
                      src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
                      alt="Seal Face Load Estimation Machine 1"
                      width={400}
                      height={200}
                      className="rounded-md shadow-lg object-cover max-h-[100px] w-[280px] mr-6"
                    />
                    <Image
                      src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
                      alt="Seal Face Load Estimation Machine 2"
                      width={400}
                      height={200}
                      className="rounded-md shadow-lg object-cover max-h-[100px] w-[280px]"
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Mechanical Face Seal Features */}
          <h3 className="text-2xl font-bold text-black mt-6">
            Mechanical Face Seal Features:
          </h3>
          <ul className="mt-4 space-y-1 text-black">
            {featurePoints.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex items-center justify-center flex-shrink-0 w-5 h-5 rounded-full border-2 border-black bg-white text-black mt-0.5">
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
                <span className="flex-1 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image Section */}
        <div className="mt-[40px] lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
            alt="Seal Assembly Large"
            className="w-full max-w-[450px] h-[250px] md:h-[220px] sm:h-[200px] rounded-md shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
