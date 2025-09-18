import React from "react";

const SealOFixInfo = () => {
  const cautionItems = [
    "Flammable Composition.",
    "Aerosol Can.",
    "Do not spray on flame or hot surfaces.",
    "Please store in cool place away from heat & sunlight.",
  ];

  const productBenefits = [
    "Powerful and fast acting.",
    "SAP Seal-O-Fix is absolutely safe on metal, rubber and painted surfaces.",
    "Will not harm marking, chrome or engraving.",
    "Ensures complete removal of all oil and grease deposits prior to Duo Cone seal assembly.",
    "Convenient and safe to use on all types of Mechanical Seals.",
    "The only effective surface preparation spray for the removal of Silicone Oils.",
  ];

  const propertiesOfMaterial = [
   
    "Chemical Type: Mineral Oils / Solvent based / NON CFC",
    "Containing proprietary ingredients, Surfactants and Conditioners",
    "Appearance: Clear BRIGHT Liquid.",
    "Odor: SOLVENT, SPECIFIC",
    "Flash Point: 50 DEGREE.CEL",
    "Specific Gravity: 0.80",
  ];

  const List = ({ items }) => (
    <ul className="space-y-1">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start text-base text-black leading-relaxed"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 min-w-[20px] rounded-full border-2 border-black bg-white text-black mt-1 mr-2 flex-shrink-0">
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
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="max-w-6xl  px-4 py-10 sm:px-6 lg:px-16 space-y-10">
      {/* Caution Section */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-4 -mt-5">Caution</h2>
        <List items={cautionItems} />
      </section>

      {/* Product Description */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-4">
          Product Description
        </h2>
        <p className="text-base leading-relaxed text-gray-800">
          SAP Seal-O-Fix is a specially developed solution for Duo Cone Seal
          assembly in housings and for heavy-duty cleansing purposes. Surface
          cleaning jobs that ordinary de-greasers cannot handle are served
          effectively with SAP Seal-O-Fix. It is a ready-to-use solvent-based
          composition, with powerful cleaning emulsifiers and soluble grease
          cutting solvent. It cuts heavy sticky rust, dust, and soils quickly
          from the seal housing surface with no harsh fumes or unpleasant odors.
          This is a proprietary product developed by SAP PARTS specially for Duo
          Cone Seals.
        </p>
      </section>

      {/* Product Benefits */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-4">
          Product Benefits
        </h2>
        <List items={productBenefits} />
      </section>

      {/* Properties Of Material */}
      <section>
        <h2 className="text-2xl font-bold text-black mb-4">
          Properties Of Material
        </h2>
        <List items={propertiesOfMaterial} />
      </section>
    </div>
  );
};

export default SealOFixInfo;
