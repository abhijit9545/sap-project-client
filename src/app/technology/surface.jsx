"use client";
import React from "react";

export default function SurfaceTreatment() {
  const treatments = [
    {
      number: "01",
      title: "Shot Blasting",
      description:
        "This controlled process uses a high velocity stream of media to clean the surface, impart a specific profile, and induce compressive residual stress.",
    },
    {
      number: "02",
      title: "Amorphous Mn Phosphating",
      description:
        "A chemical conversion coating that forms a non-crystalline phosphate layer.",
    },
    {
      number: "03",
      title: "Cathodic Electro–Deposition (CED) Coating",
      description:
        "An electrolytic process that applies a uniform polymer film with precise thickness.",
    },
    {
      number: "04",
      title: "MOS2 & WS2 Coatings",
      description:
        "Molybdenum Disulfide (MoS2) & Tungsten Disulfide (WS2) are lamellar solid lubricants applied to reduce the coefficient of friction and prevent adhesive wear under high-contact pressure loads.",
    },
    {
      number: "05",
      title: "Zn Passivation",
      description:
        "A chemical treatment applied to a zinc-coated surface to form a passive film.",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 lg:px-20 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-3xl font-bold text-[#FACC48]">
        Surface Treatment & Coatings
      </h2>
      <h3 className="text-xl md:text-2xl font-semibold text-[#0E509E] mt-2">
        Precision Surface Treatments and Coatings
      </h3>

      {/* Description */}
      <p className="text-gray-700 max-w-5xl mx-auto mt-4 mb-12 leading-relaxed">
        SAP Parts employs a suite of technically advanced surface treatment and
        coating processes to engineer metal components for maximum performance
        and longevity in the most demanding off-highway applications.
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {treatments.map((item, index) => (
          <div
            key={index}
            className={`bg-gray-50 rounded-lg shadow-md p-6 text-left flex flex-col ${
              index >= 3 ? "lg:col-span-1 lg:mx-auto" : ""
            }`}
          >
            <span className="text-2xl font-bold text-[#FACC48] opacity-80">
              {item.number}
            </span>
            <h4 className="text-lg font-semibold text-[#0E509E] mt-2">
              {item.title}
            </h4>
            <p className="text-gray-700 text-sm mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
