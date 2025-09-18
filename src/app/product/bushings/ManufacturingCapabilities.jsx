import React from "react";

export default function ManufacturingCapabilities() {
  return (
    <section className="bg-white py-20 w-full max-w-6xl px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-4xl font-bold text-[#0E509E]">
          Manufacturing & Testing Capabilities (Product–Specific)
        </h2>
        <p className="mt-2 text-gray-600 max-w-xl mx-auto">
          SAP Parts™ manufactures bushings in a vertically integrated facility,
          ensuring full control over quality, material traceability, and turnaround time.
        </p>

        <div className="mt-12 flex flex-col md:flex-row justify-center items-stretch gap-8">
          {/* Manufacturing & Design Features */}
          <div className="max-w-lg w-full bg-white border rounded-xl p-8 text-left shadow-md min-h-[380px] flex flex-col transition-all duration-300 hover:bg-[#0E509E] hover:text-white cursor-pointer group">
            <h3 className="text-2xl font-semibold mb-4 relative text-[#0E509E] group-hover:text-white">
              Manufacturing & Design Features
              <span className="block w-10 h-1 bg-[#FACC48] mt-1"></span>
            </h3>
            <ul className="list-disc list-inside space-y-3 text-lg text-black group-hover:text-white">
              <li className="mt-10">
                Two geometrically identical metal rings installed face-to-face in matching housings,
                supported by elastomer rings (DO-type) or trapezoid Torric rings (DF-type)
              </li>
              <li className="mt-5">
                Housing geometry and ramp angle are optimized for oil retention and ring preload
              </li>
              <li className="mt-5">
                Custom seal designs available for non-standard sizes, housing configurations, or novel elastomer/metal materials
              </li>
            </ul>
          </div>

          {/* Testing & Validation */}
          <div className="max-w-lg w-full bg-white border rounded-xl p-8 text-left shadow-md min-h-[380px] flex flex-col transition-all duration-300 hover:bg-[#0E509E] hover:text-white cursor-pointer group">
            <h3 className="text-2xl font-semibold mb-4 relative text-[#0E509E] group-hover:text-white">
              Testing & Validation
              <span className="block w-10 h-1 bg-[#FACC48] mt-1"></span>
            </h3>
            <ul className="list-disc list-inside space-y-3 text-lg text-black group-hover:text-white">
              <li className="mt-10">
                Each seal undergoes rigorous assembly tolerance and face flatness testing
              </li>
              <li className="mt-5">
                Performance proven for continuous peripheral speeds up to 10 m/s and operating temperatures from –55 °C to +200 °C
              </li>
              <li className="mt-5">
                Validated for performance in corrosive and abrasive media in compliance with international standards
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
