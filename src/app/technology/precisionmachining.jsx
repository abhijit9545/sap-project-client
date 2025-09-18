"use client";
import React from "react";

const PrecisionMachining = () => {
  const machiningProcesses = [
    {
      title: "Advanced CNC Machining",
      description:
        "Our foundation is built on the power of CNC Turning and Vertical Machining Centers (VMC). These automated systems allow us to perform complex, multi-axis operations with unmatched accuracy. We routinely achieve sub-micron-level tolerances and superior surface finishes, ensuring that every component delivers a perfect fit and reliable performance. This precision is essential for parts that must operate flawlessly under extreme conditions.",
      image: "/assets/technology/PrecisionMachining.png",
    },
    {
      title: "EDM Wire Cutting",
      description:
        "For materials too hard or profiles too intricate for traditional cutting tools, we utilize Electrical Discharge Machining (EDM). Our wire cutting process uses an electrically charged wire to precisely slice through metal, regardless of its hardness. This capability enables us to create intricate internal shapes, sharp corners, and complex, non-linear profiles that are impossible to produce with conventional machining methods.",
      image: "/assets/technology/PrecisionMachining.png",
    },
    {
      title: "Customized SPMs",
      description:
        "To address unique production challenges and facilitate the development of innovative products, we design and build Customized Special Purpose Machines (SPMs). These bespoke machines are engineered to automate highly specific tasks and machine unusual geometries that fall outside the scope of standard equipment. This flexibility allows us to create components with tailored specifications, giving our clients a significant competitive edge.",
      image: "/assets/technology/PrecisionMachining.png",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E]">
          Precision Machining
        </h2>
        <p className="text-gray-700 mt-4 max-w-3xl mx-auto">
          At SAP Parts, we don’t just cast high-performance materials; we finish
          them with a level of precision that meets the most stringent industry
          standards. Our state-of-the-art machining capabilities are designed to
          produce components with the complex geometries and exacting tolerances
          required for modern heavy industries.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {machiningProcesses.map((process, index) => (
          <div
            key={index}
            className="bg-white border border-[#FACC48] rounded-lg shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center p-6"
          >
            {/* Larger Responsive Image */}
            <div className="overflow-hidden rounded-lg mb-4 w-64 h-40 md:w-70 md:h-44 ">
              <img
                src={process.image}
                alt={process.title}
                className="w-full h-full object-cover transform transition duration-500 hover:scale-105"
              />
            </div>
            {/* Card Content */}
            <h4 className="text-lg font-bold text-[#0E509E] mb-3">
              {process.title}
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed text-justify">
              {process.description}
            </p>
          </div>
        ))}
      </div>

      {/* Footer Text */}
      <div className="text-center mt-12 max-w-4xl mx-auto">
        <p className="text-gray-700">
          Our comprehensive approach to precision machining, from initial casting
          to final finishing, ensures that every component we deliver is a
          perfect embodiment of quality, accuracy, and engineering excellence.
        </p>
      </div>
    </section>
  );
};

export default PrecisionMachining;
