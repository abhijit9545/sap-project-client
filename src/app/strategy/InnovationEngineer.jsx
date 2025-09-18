import React from "react";

const features = [
  {
    title: "Customized Engineering",
    description:
      "From redesigning existing parts to creating completely new solutions, we adapt our engineering to customer requirements.",
    highlight: false,
  },
  {
    title: "Technology Integration",
    description:
      "We leverage new technologies, better materials, advanced machining, and smarter designs to deliver superior results.",
    highlight: false, // special card
  },
  {
    title: "Agile Development",
    description:
      "Our flexible processes allow us to respond quickly to customer needs, reducing time-to-market for customized products.",
    highlight: false,
  },
  {
    title: "Energy Efficiency",
    description:
      "Optimized manufacturing processes reduce energy consumption.",
    highlight: false,
  },
  {
    title: "Waste Reduction",
    description:
      "Smart production methods ensure minimal scrap and better resource utilization.",
    highlight: false,
  },
  {
    title: "Recycling Initiatives",
    description:
      "We reuse materials wherever possible, ensuring circular benefits.",
    highlight: false,
  },
];

export default function InnovationSection() {
  return (
    <section className="bg-white py-16 px-6 sm:px-10 lg:px-16  max-w-6xl ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E509E] mb-6">
          Innovation Through Engineering
        </h2>

        {/* Subtext */}
        <p className="text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed">
          Excellence is not just about maintaining standards—it’s about pushing them higher. 
          Our engineering teams constantly explore new materials, technologies, and methods 
          to improve product performance and durability. We believe innovation should never 
          be innovation for its own sake. True innovation begins by listening to customers, 
          understanding their unique challenges, and designing solutions that truly make a difference. 
          For us, customers are not just buyers—they are partners in shaping better, smarter, 
          and more efficient products.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className={`group rounded-lg shadow-sm p-6 text-center transition-all duration-300 
                ${item.highlight
                  ? "bg-[#0E509E] text-white font-medium"
                  : "bg-white border border-gray-200 hover:bg-[#0E509E]"} 
              `}
            >
              <h3
                className={`text-lg font-bold mb-3 transition-colors duration-300
                  ${
                    item.highlight
                      ? "text-[#FACC48]"
                      : "text-[#0E509E] group-hover:text-[#FACC48]"
                  }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-sm sm:text-base leading-relaxed transition-colors duration-300
                  ${
                    item.highlight
                      ? "text-white"
                      : "text-gray-700 group-hover:text-white"
                  }`}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
