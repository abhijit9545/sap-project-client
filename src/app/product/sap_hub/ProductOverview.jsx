import React from 'react';
import Image from 'next/image';

export default function ProductOverview() {
  return (
    <section className="md:px-12 py-16 w-full max-w-6xl px-4 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Left Side - Image with double yellow borders and 2px gap */}
        <div className="w-full md:w-1/2 flex justify-center">
          {/* Outer yellow dashed border */}
          <div className="p-1 border-2 border-[#FACC48] border-dashed rounded-md">
            {/* Spacer div to simulate 2px gap */}
            <div className="p-1 bg-white rounded-md">
              {/* Inner solid yellow border */}
              <div className="border-2 border-[#FACC48] border-dashed rounded-md overflow-hidden">
                <div className="w-full max-w-md aspect-video overflow-hidden ml-0 md:ml-6">
                  <Image
                    src="/assets/product/mechanical_face/productoverview.jpg"
                    alt="Updated Product Image"
                    width={800}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Text */}
        <div className="w-full md:w-1/2 text-center md:text-left md:-mr-7">
          <h2 className="text-4xl font-bold text-[#0E509E] mb-4">Product Overview</h2>
          <p className="text-base text-gray-700 font-medium mb-4">
            High-Performance Steel & Non-Ferrous Bushings<br />
            Precision-Engineered. Heat-Treated. Built to Endure.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            SAP Parts™ offers an extensive range of hardened steel and non-ferrous bushings designed
            for high-load, wear-intensive environments. With in-house heat treatment and CNC machining
            capabilities, our bushings deliver tight tolerances, extended service life, and superior
            load-bearing performance for demanding OEM applications.
          </p>
        </div>

      </div>
    </section>
  );
}
