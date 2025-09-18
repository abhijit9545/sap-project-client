import React from "react";
import Image from "next/image";

export default function RotovatorSection() {
  // You can change these values to adjust image size
  const imageWidth = 500;  // px
  const imageHeight = 100; // px
  const imageTailwind = "w-[500px] h-[200px]"; // also adjustable

  return (
    <section className="flex flex-col md:flex-row items-start gap-8 px-4 py-10 sm:px-6 lg:px-16 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Text Section */}
        <div className="flex-1">
          <h2 className="text-xl md:text-3xl font-bold mb-4">
            Application Of Mechanical Seals In Rotovator Assembly
          </h2>

          <p className="mb-4 text-gray-700 leading-relaxed">
            A Rotovator is also called as Rotary tiller, which consists of a steel frame, 
            a rotary shaft on which blades are mounted, power transmission system and gearbox. 
            The blades are of L-type, made from medium carbon steel or alloy steel, hardened and 
            tempered to suitable hardness. The PTO of tractor drives the rotovator. Rotary motion 
            of the PTO is transmitted to the shaft carrying the blades through gearbox and 
            transmission system. A good seedbed and pulverization of the soil is achieved in a 
            single pass of the rotovator.
          </p>

          <p className="mb-4 text-gray-700 leading-relaxed">
            Rotavator is the most efficient system when we ask for a definitive tillage solution. 
            Irrespective of the soil type, the conditions or amount of residues: The result is 
            always the best. It can be adjusted to get many different working depths and soil 
            finish with very easy changes. The Rotavator is also the most versatile implement for 
            two purposes.
          </p>

          <ul className="list-decimal list-inside text-gray-700 space-y-2">
            <li>
              Crumbling: It can be set from a very coarse tillage to a very fine finish
            </li>
            <li>
              Residues mixing: It can cope with high amounts of weeds or trash without blocking 
              and giving the most perfect mixture of the residues. The benefits are a complete 
              clean surface and easy incorporation of organic material to the soil.
            </li>
          </ul>
        </div>

        {/* Right Images Section */}
        <div className="flex flex-col gap-6 mt-5">
          <Image
            src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
            alt="Seal Face Load Estimation Machine 1"
            width={imageWidth}
            height={imageHeight}
            className={`rounded-md shadow-lg object-cover ${imageTailwind}`}
          />
          <Image
            src="/assets/resources/maintenance tips/seals assembly guide/Supporting.png"
            alt="Seal Face Load Estimation Machine 2"
            width={imageWidth}
            height={imageHeight}
            className={`rounded-md shadow-lg object-cover ${imageTailwind}`}
          />
        </div>
      </div>
    </section>
  );
}
