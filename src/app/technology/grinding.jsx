"use client";
import React from "react";

export default function GrindingAndSuperfinishing() {
  return (
    <section className="bg-white py-16 px-6 lg:px-20 text-center">
      {/* Title */}
      <h2 className="text-3xl lg:text-4xl font-bold text-[#0E509E] mb-6">
        Grinding and Superfinishing
      </h2>

      {/* Description */}
      <p className="text-gray-700 max-w-4xl mx-auto mb-10 leading-relaxed">
        SAP Parts' commitment to quality is underscored by its advanced precision
        grinding capabilities, which are essential for achieving the extremely
        tight tolerances and superior surface finishes required for high-performance
        components. Our state-of-the-art grinding machines are an integral part of
        our manufacturing process, ensuring that products such as bushings, sleeves,
        bearings, and metal face seals perform flawlessly in demanding applications.
      </p>

      {/* Subheading */}
      <h3 className="text-xl lg:text-2xl font-semibold text-[#0E509E] mb-8">
        Our Precision Grinding Processes
      </h3>

      {/* Attached Cards */}
      <div className="flex flex-col md:flex-row border border-[#0E509E]  rounded-lg overflow-hidden">
        {/* Card 1 */}
        <div className="bg-[#FACC48] p-6 md:w-1/3 border-b md:border-b-0 md:border-r border-[#0E509E] ">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">
            Centerless Grinding
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            This process is employed for grinding the external diameter of
            cylindrical parts without the need for a central mount. It is highly
            efficient for high-volume production and ensures exceptional
            concentricity and dimensional accuracy, which is vital for components
            like shafts and pins.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#FACC48] p-6 md:w-1/3 border-b md:border-b-0 md:border-r border-[#0E509E] ">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">
            Bore Grinding
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            To achieve precise internal diameters, we utilize bore grinding. This
            method is crucial for components such as bushings and sleeves, where the
            inner surface must meet exacting specifications for fit and function.
            Bore grinding ensures the component can house other parts with minimal
            friction and maximum stability.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#FACC48] p-6 md:w-1/3">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">
            Surface Grinding
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            We employ surface grinding to produce flat, parallel surfaces with a high
            degree of flatness and a smooth finish. This process is essential for
            components like metal face seals, where a perfectly flat surface is
            required for a reliable, leak-proof seal. Our advanced surface grinding
            setups ensure that every part meets the highest standards for flatness
            and parallelism.
          </p>
        </div>
      </div>
    </section>
  );
}
