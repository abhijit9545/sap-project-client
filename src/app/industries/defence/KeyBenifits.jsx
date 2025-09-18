import React from 'react';
import { Check } from 'lucide-react';

const benefits = [
  'Certified to Serve',
  'Custom Solutions for Strategic Systems',
  'Zero Tolerance for Failure',
  'Field-Tested Durability',
];

export default function KeyBenefits() {
  return (
    <section className="relative text-white py-12 md:py-16 px-4 max-w-6xl overflow-hidden">
      {/* Blurred Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center filter blur-sm scale-105"
        style={{
          backgroundImage:
            "url('/assets/industries/agriculture/agriculturebanner.jpg')",
        }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl  text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FACC48] mb-4 leading-snug">
          Key Benefits
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-10 px-2 md:px-6">
          Built for Field Performance, Trusted by OEMs Globally
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 place-items-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex justify-center w-full">
              <div className="w-full max-w-[220px] sm:max-w-[240px] md:max-w-[260px] border border-white p-6 rounded-xl bg-transparent flex flex-col items-center text-center transition duration-300 hover:shadow-[0_0_15px_2px_rgba(250,204,21,0.7)]">
                {/* Icon circle */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-white mb-4 bg-transparent">
                  <Check className="text-white w-5 h-5 sm:w-6 sm:h-6" strokeWidth={3} />
                </div>
                <p className="text-xs sm:text-sm md:text-base font-medium text-white drop-shadow-md">
                  {benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
