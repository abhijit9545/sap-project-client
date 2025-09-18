import React from "react";

export default function QuotingValidation() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Left Image with hover zoom */}
      <div className="relative rounded-lg overflow-hidden shadow-lg h-64 md:h-80 mt-5 group">
        <img
          src="/assets/technology/CastingProcess.png" // replace with your image path
          alt="Workers with helmets"
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 w-full h-10 bg-[#FACC48]"></div>
      </div>

      {/* Right Content */}
      <div>
        <h2 className="text-2xl font-bold text-blue-800 mb-4">
          Quoting performance validation
        </h2>
        <p className="text-gray-700 mb-4">
          To ensure the reliability of these treatments, SAP Parts utilizes
          advanced, in-house test protocols:{" "}
          <span className="font-bold">Continuous Salt Spray Test:</span> It
          rigorously evaluates the coating's ability to withstand harsh corrosive
          environments over an extended period.
        </p>

        <p className="text-gray-700 mb-4">
          <span className="font-bold">Electro potentiometric Analysis:</span> A
          sophisticated electrochemical technique used to precisely measure and
          characterize the corrosion potential and galvanic behavior of the coated
          material, providing a quantitative assessment of its protective
          properties.
        </p>

        <p className="text-gray-700">
          <span className="font-bold">Adhesion Testing:</span> This protocol
          measures the bond strength between the coating and the substrate.
        </p>
      </div>
    </section>
  );
}
