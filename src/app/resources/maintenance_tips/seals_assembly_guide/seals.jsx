import React from "react";

export default function SealsAssemblyGuide() {
  const terminology = [
    "Seal Ring",
    "Rubber Toric",
    "Housing Retainer",
    "Housing Ramp", // after this, we will insert images
    "Seal Ring Housing",
    "Seal Ring Face",
    "Seal Ring Ramp",
    "Seal Ring Retaining Lip",
    "Installation Tool",
  ];

  return (
    <section className=" px-4 py-10 sm:px-6 lg:px-16 max-w-6xl">
      <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-10">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <h1 className="text-3xl font-bold text-[#0E509E] mb-2">
            Seals Assembly Guide
          </h1>
          <h2 className="text-[#FACC48] font-semibold text-xl mb-6">
            Guidelines For Duo-Cone Seals Installation
          </h2>

          <h3 className="font-bold text-lg mb-2">Mechanical Seal Design</h3>
          <p className="text-[#363636] mb-8 leading-relaxed">
            Mechanical Face Seals are fitted in Groove of retaining housing groove,
            to form the sealing at the adjoining faces. Metal faces are precision
            lapped. The ramp angle of Seal and Housings are slightly different and
            form a wedge for the rubber ring to slide into and form a compressed
            profile giving load on the seals and making it intact.
          </p>

          <h3 className="font-bold text-lg mb-4">Terminology:</h3>
          <ul className="space-y-3">
            {terminology.map((term, idx) => (
              <React.Fragment key={idx}>
                <li className="flex items-center space-x-3 text-[#363636] font-semibold">
                  {/* Smaller bold bullet circle with bold arrow */}
                  <span className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-black bg-white text-black">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="w-3 h-3 font-bold"
  >
    <path
      fillRule="evenodd"
      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 01.083 1.32l-.083.094-6 6a1 1 0 01-1.497-1.32l.083-.094L14.585 11H3a1 1 0 01-.117-1.993L3 9h11.585l-4.292-4.293a1 1 0 01-.083-1.32l.083-.094z"
      clipRule="evenodd"
    />
  </svg>
</span>

                  <span>{term}</span>
                </li>

                {/* After "Housing Ramp", insert two images */}
                {term === "Housing Ramp" && (
                  <div className="flex flex-col sm:flex-row gap-4 mt-4 ml-14 ">
                    <img
  src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
  alt="Housing Ramp Diagram 1"
  className="w-full sm:w-1/2 h-40 sm:h-20 md:h-20 lg:h-20 rounded-md object-cover"
/>


                    <img
                      src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
                      alt="Housing Ramp Diagram 2"
                      className="w-full sm:w-1/2 h-40 sm:h-20 md:h-20 lg:h-20 rounded-md object-cover"
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </ul>

          {/* Two small images side by side */}
          {/* <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <img
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
              alt="Seal Assembly"
              className="w-full sm:w-1/2 rounded-md object-cover"
            />
            <img
              src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
              alt="Seal Assembly"
              className="w-full sm:w-1/2 rounded-md object-cover"
            />
          </div> */}
        </div>

        {/* Right Image */}
        <div className="mt-8 lg:mt-0 lg:w-1/2 flex justify-center lg:justify-end">
  <img
    src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
    alt="Seal Assembly Large"
    className="w-full h-30 sm:h-30 md:h-36 lg:h-64 rounded-md shadow-lg object-cover"
  />
</div>

      </div>
    </section>
  );
}
