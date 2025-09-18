'use client';
import React from 'react';
import Image from 'next/image';

export default function Whychooseus() {
  return (
    <section className="bg-white py-16 sm:py-20 w-full px-4 -mt-10 flex justify-center  max-w-6xl">
      <div className="w-full max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">

          {/* Left Side: Heading, Description, Image */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 text-left">
              Why Choose Us
            </h2>
            <p className="text-[#363636] max-w-md text-left text-sm sm:text-base leading-relaxed">
              At SAP Parts, we combine industry expertise, innovation, and a client-first approach
              to deliver solutions that make a measurable difference. Here’s why partners trust us.
            </p>

            {/* Hoverable Image */}
            <div className="w-full max-w-md rounded-lg mb-6 mt-8 shadow-md overflow-hidden group">
              <Image
                src="/assets/home/why-choose-us.jpg"
                alt="Why Choose Us"
                width={400}
                height={300}
                className="w-full h-auto object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
              />
            </div>
          </div>

          {/* Right Side: Circles and Titles */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 mt-6 sm:mt-10">
              {[
                { title: 'Over 20 Years of Expertise', number: '01' },
                { title: 'Global Supply Network', number: '02' },
                { title: 'Precision Manufacturing', number: '03' },
                { title: 'ISO-Certified Processes', number: '04' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 sm:w-48 h-20 sm:h-24 overflow-hidden rounded-b-full bg-slate-100 flex items-center justify-center">
                    <span className="text-[#facc48] font-bold text-4xl sm:text-5xl">{item.number}</span>
                  </div>
                  <h3 className="text-[#0E509E] text-center text-sm sm:text-base font-bold px-2 mt-3">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Know More Button */}
            <div className="flex justify-center lg:justify-end">
              <button className="bg-[#facc48] text-[#363636] mr-45 font-semibold mt-8 sm:mt-10 px-6 py-2 rounded transition-all duration-300 hover:bg-[#0E509E] hover:text-white hover:scale-105">
                Know More
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
