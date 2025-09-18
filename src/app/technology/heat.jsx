import React from "react";

const HeatTreatments = () => {
  const treatments = [
    {
      title: "Hardening and Tempering",
      description:
        "This basic process makes steel harder and stronger. We heat the part up, cool it very quickly in a process called quenching, and then heat it again at a lower temperature (tempering) to make it less brittle.",
    },
    {
      title: "Cryogenic Treatment",
      description:
        "We make our parts even tougher by cooling them down to extremely low temperatures, as low as -196°C. This changes the metal's structure to make it much more resistant to wear and helps it keep its shape perfectly.",
    },
    {
      title: "Induction Hardening",
      description:
        "This method uses a special coil to heat just the surface of a part very quickly before cooling it down. The result is a part with a super hard outer layer and a softer, tougher core, which is great for parts that take a lot of wear on the outside.",
    },
    {
      title: "Carburizing, Nitriding, & Nitrocarburizing",
      description:
        "These are processes where we put carbon, nitrogen, or both into the surface of the steel. This creates a hard, durable outer layer, or 'case,' while the inside of the part stays tough.",
    },
    {
      title: "Laser Treatment",
      description:
        "For very specific spots, we use a laser to heat and harden just that area. This lets us make certain parts of a component stronger without affecting the rest of it.",
    },
    {
      title: "Plug Quenching",
      description:
        "This is a smart way to cool down thin or ring-shaped parts to prevent them from bending or warping. We hold the part in a special tool while it cools, so it stays perfectly in shape.",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] ">
          Heat Treatments
        </h2>
        <p className="text-gray-600 mt-2">At SAP Parts</p>
        <p className="text-gray-600">We have our own</p>
        <h3 className="text-xl md:text-2xl font-semibold text-[#0E509E]  mt-4">
          Our Core Heat Treatment Processes
        </h3>
      </div>

      {/* Cards Grid (Responsive & Equal Height) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6">
        {treatments.map((treatment, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between p-6 border border-[#FACC48] 
                        ${
                          (index + 1) % 3 !== 0 && "lg:border-r"
                        }  /* Right border for 1st & 2nd card in desktop */
                        ${
                          (index + 1) % 2 !== 0 && "md:border-r lg:border-r-0"
                        }  /* Right border for 1st card in tablet */
            `}
          >
            <h4 className="text-lg font-semibold text-[#FACC48] mb-3">
              {treatment.title}
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed flex-grow">
              {treatment.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeatTreatments;
