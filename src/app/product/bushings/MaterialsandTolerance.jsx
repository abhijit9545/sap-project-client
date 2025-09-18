import React from "react";

export default function MaterialsSection() {
  return (
    <section className="bg-[#FACC48] py-12 px-6 md:px-16 max-w-6xl ">
      <div className="max-w-5xl mx-auto ">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] mb-8 text-center">
          Materials, Sizes, and Tolerances
        </h2>

        <ul className="space-y-6 text-lg text-black  ">
          <li>
            <p className="font-bold">Metal Seal Rings:</p>
            <p>
              Ni-Hard Cast Iron: Carbide-martensite structure, naturally 58–64 HRC
            </p>
            <p>
              Forged Steel (SAE 52100-grade): Tempered martensite, up to 65 HRC
              for maximum wear resistance
            </p>
          </li>

          <li>
            <p className="font-bold">Elastomer Elements:</p>
            <p>
              NBR, NBR-LT, HNBR, Viton (FKM), Silicone selected per temperature,
              oil or abrasion requirements
            </p>
          </li>

          <li>
            <p className="font-bold">
              Size Range:
            </p>
            <p>
              OD from 50 mm up to 1300 mm
            </p>
          </li>

          <li>
            <p className="font-bold">
              O-Ring Compression:
            </p>
            <p>
              ~25% volumetric compressed in housing ramp profile for optimal
              sealing and alignment
            </p>
          </li>

          <li>
            <p className="font-bold">Surface Finish:</p>
            <p>
              Machining quality of Rz 10 µm (Ra ≤ 6.5 µm), scratch/pore-free housing
              & seal surfaces recommended
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
