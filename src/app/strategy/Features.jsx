"use client";

import React from "react";

const features = [
  {
    title: "Design Expertise",
    description:
      "Our engineers use advanced design tools and simulations to create parts that meet exact specifications while considering real-world conditions.",
  },
  {
    title: "Strict Quality Control",
    description:
      "Every product is tested against international standards using cutting-edge inspection tools. Nothing leaves our facility without passing rigorous quality checks.",
  },
  {
    title: "Industry Insights",
    description:
      "By studying market trends and industry shifts, we anticipate challenges customers may face tomorrow.",
  },
  {
    title: "Tailored Approach",
    description:
      "Instead of offering “one-size-fits-all” products, we focus on developing solutions that are relevant and specific.",
  },
  {
    title: "Extended Life Cycles",
    description:
      "Our components reduce the need for frequent replacements, cutting costs and reducing waste.",
  },
  {
    title: "Sustainable Value",
    description:
      "Products that last longer support our customers’ goals of efficiency and responsible resource use.",
  },
  {
    title: "Scalable Solutions",
    description:
      "We design products that serve both local needs and global applications.",
  },
];

const Features = () => {
  return (
    <section className="bg-[#FACC48] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12  max-w-6xl ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E509E] mb-12">
          Precision at Every Stage
        </h2>

        {/* Grid for first 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center mb-8">
          {features.slice(0, 4).map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full w-full max-w-[250px] min-h-[220px]"
            >
              <h3 className="text-lg font-bold text-[#0E509E] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed flex-1">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Centered row for last 3 cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {features.slice(4).map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full w-full max-w-[250px] min-h-[220px]"
            >
              <h3 className="text-lg font-bold text-[#0E509E] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed flex-1">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
