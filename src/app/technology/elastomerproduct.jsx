"use client";
import React from "react";

export default function ElastomerProducts() {
  return (
    <section className="bg-white py-16 px-6 lg:px-20 text-center">
      {/* Title */}
      <h2 className="text-3xl md:text-3xl font-bold text-[#FACC48] mb-4">
        Elastomer Moulding and Polymer Products
      </h2>

      {/* Description */}
      <p className="text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed">
        At SAP Parts, our in-house elastomer manufacturing shop provides us with
        a distinct advantage in producing highly reliable O-rings and T-rings
        for metal face seals. This integrated capability allows for complete
        control over the entire process, from material selection to the final
        product.
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-[#0E509E] text-white rounded-lg p-6 shadow-md">
          <h4 className="text-lg font-semibold text-[#FACC48] mb-3">
            Diverse Material Expertise
          </h4>
          <p className="text-sm leading-relaxed">
            We work with a wide range of high-performance rubber grades,
            including NBR, HNBR, NBR-LT, FKM, and Silicone, ensuring we can
            select the perfect material to meet your application's specific
            demands.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#0E509E] text-white rounded-lg p-6 shadow-md">
          <h4 className="text-lg font-semibold text-[#FACC48] mb-3">
            Application-Specific Development
          </h4>
          <p className="text-sm leading-relaxed">
            Our dedicated R&amp;D team develops and validates proprietary
            elastomer solutions tailored for the harsh conditions of off-highway
            applications.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#0E509E] text-white rounded-lg p-6 shadow-md">
          <h4 className="text-lg font-semibold text-[#FACC48] mb-3">
            Rigorous Validation
          </h4>
          <p className="text-sm leading-relaxed">
            Through advanced testing protocols that simulate real-world
            environments, we precisely characterize a polymer's performance
            against stresses like high-speed rotation and extreme temperatures.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-[#0E509E] text-white rounded-lg p-6 shadow-md">
          <h4 className="text-lg font-semibold text-[#FACC48] mb-3">
            Proven Reliability
          </h4>
          <p className="text-sm leading-relaxed">
            This meticulous, scientific approach guarantees that our elastomer
            components are not only perfectly matched to their metal counterparts
            but are also proven to provide predictable and durable sealing
            performance.
          </p>
        </div>
      </div>
    </section>
  );
}
