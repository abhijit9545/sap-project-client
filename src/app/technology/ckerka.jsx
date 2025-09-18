import React from "react";

const CastingProcess = () => {
  return (
    <section className="bg-white py-12 px-6 lg:px-16">
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-3xl font-bold text-[#0E509E]  mb-4">
          Cker kaCentrifugal Casting Process
        </h2>
        <p className="text-gray-700 leading-relaxed">
          SAP Parts CENTRiCAST Process is a specialized centrifugal casting
          method that uses centrifugal force to produce high-quality, dense, and
          durable metal components like rings, sleeves, and bushings. It is
          particularly effective for creating wear-resistant parts from
          materials like Carbicid Graphitic Ni-Hard Alloy White Cast Iron.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Left Image with Hover Zoom */}
        <div className="flex justify-center items-stretch overflow-hidden rounded-lg shadow-lg group">
          <img
            src="/assets/technology/CastingProcess.png"
            alt="Worker with safety helmet"
            className="rounded-lg w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="flex flex-col justify-between">
          {/* Unique Manufacturing */}
          <div>
            <h3 className="text-2xl font-bold text-[#0E509E] mb-6">
              Unique Manufacturing Processes
            </h3>

            <div className="space-y-6">
              {/* Section 1 */}
              <div>
                <h4 className="text-lg font-semibold text-[#0E509E] ">
                  CENTRiCAST Process
                </h4>
                <p className="text-gray-700">
                  This is SAP Parts&apos; core technology, a highly controlled
                  centrifugal casting method. This directed solidification pushes
                  impurities towards the inner diameter of the casting, leaving a
                  pure, strong outer layer critical for wear-resistant
                  applications.
                </p>
              </div>

              {/* Section 2 */}
              <div>
                <h4 className="text-lg font-semibold text-[#0E509E] ">
                  Robotic Near–Net–Shape Casting
                </h4>
                <p className="text-gray-700">
                  SAP Parts integrates advanced robotics into its casting
                  process. Robots handle critical tasks with extreme precision,
                  from mold preparation to pouring molten metal. This level of
                  control minimizes human error and allows for the creation of
                  parts that are very close to their final dimensions,
                  significantly reducing costly post-casting machining.
                </p>
              </div>

              {/* Section 3 */}
              <div>
                <h4 className="text-lg font-semibold text-[#0E509E] ">
                  Proprietary Materials
                </h4>
                <p className="text-gray-700">
                  SAP Parts has developed its own proprietary metallurgical
                  grades to meet specific performance demands that generic
                  alloys cannot. These materials are formulated and produced
                  exclusively using the CENTRiCAST process.
                </p>
              </div>
            </div>
          </div>

          {/* Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Card 1 */}
            <div className="bg-[#0E509E]  text-white p-4 rounded-lg shadow-lg w-full">
              <h5 className="text-lg font-semibold mb-2 text-[#facc48]">
                JaliKayas
              </h5>
              <p className="text-sm leading-relaxed">
                This grade is engineered for high abrasion resistances. Its
                composition is designed with a high volume of very fine, hard
                carbides, which resist the cutting and scratching action of
                abrasive particles. The CENTRiCAST process ensures these
                carbides are uniformly distributed.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0E509E]  text-white p-4 rounded-lg shadow-lg w-full">
              <h5 className="text-lg font-semibold mb-2 text-[#facc48]">
                KrsNayas
              </h5>
              <p className="text-sm leading-relaxed">
                This grade is developed for high wear and impact resistance.
                KrsNayas balances extreme hardness with a degree of toughness.
                Its unique microstructure allows it to resist wear while
                withstanding fatigue and fracture that can occur under repeated
                impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CastingProcess;
