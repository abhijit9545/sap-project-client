import React from 'react';
import { Check } from 'lucide-react';

const benefits = [
  'Ultra-Precision Engineering',
  'Advanced R&D for Custom Needs',
  'Trusted by Automation & Robotics OEMs',
  'Lightweight Yet Strong Designs',
];

export default function KeyBenefits() {
  return (
    <section className="relative text-white py-16 px-4 max-w-6xl overflow-hidden">
      {/* Blurred Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center filter blur-sm scale-105"
        style={{
          backgroundImage:
            "url('/assets/industries/agriculture/agriculturebanner.jpg')",
        }}
      ></div>

      {/* Dark overlay over blurred image */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl  text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FACC48] mb-4">
          Key Benefits
        </h2>
        <p className="text-base md:text-xl lg:text-2xl mb-10 px-2 sm:px-6">
          Built for Field Performance, Trusted by OEMs Globally
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex justify-center">
              <div className="w-full max-w-[250px] border border-white p-6 rounded-xl bg-transparent flex flex-col items-center text-center transition duration-300 hover:shadow-[0_0_15px_2px_rgba(250,204,21,0.7)]">
                {/* Icon circle */}
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white mb-4 bg-transparent">
                  <Check className="text-white w-6 h-6" strokeWidth={3} />
                </div>
                <p className="text-sm sm:text-base md:text-lg font-medium text-white drop-shadow-md">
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
