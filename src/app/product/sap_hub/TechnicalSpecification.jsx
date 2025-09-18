import React from "react";

export default function TechnicalSpecificationsTable() {
  return (
    <section className="bg-white py-20 w-full max-w-6xl px-4 md:px-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-4xl font-bold text-[#0E509E]">
          Technical Specifications & Features
        </h2>
      </div>

      <div className="overflow-x-auto max-w-5xl mx-auto">
        <table className="min-w-full table-auto border-2 border-[#0E509E]">
          <thead className="bg-gray-300">
            <tr>
              <th className="text-center text-2xl font-semibold text-black border-2 border-[#0E509E] px-4 py-3">
                Feature
              </th>
              <th className="text-center text-2xl font-semibold text-black border-2 border-[#0E509E] px-4 py-3">
                Benefit
              </th>
            </tr>
          </thead>
          <tbody className="text-center text-[#0E509E] text-lg ">
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Precision‑lapped metal seal faces
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
               Smooth interruption‑free contact; no micro‑scratches
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Self‑renewing seal geometry
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Maintains sealing performance as wear progresses
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Elastomeric preloaded O‑rings or Torric rings
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Constant axial contact and torque transmission
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Supports peripheral sliding speeds up to ~5–10 m/s
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Prevents cold welding while enabling wear control
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Special alloy materials (Ni‑Hard cast iron, forged steel)
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                High hardness (58–75 HRC), exceptional wear and corrosion resistance
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                CED coatings available
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                <a
                  href="#"
                  className="text-[#0E509E]  hover:text-[#0E509E]"
                >
                  Adds salt‑spray protection (≥1000 h as per ASTM B117)
                </a>
              </td>
            </tr>
            <tr>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                Multiple elastomer options (NBR, Viton, HNBR)
              </td>
              <td className="border-2 border-[#0E509E] px-4 py-3">
                <a
                  href="#"
                  className="text-[#0E509E]  hover:text-[#0E509E]"
                >
                  Temperature, chemical, and wear resistance tailored to your application
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
