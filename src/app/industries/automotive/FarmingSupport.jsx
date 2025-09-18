import React from 'react';
import Image from 'next/image';

export default function FarmingSupportSection() {
  return (
    <section className="bg-white py-16 md:py-20 px-4 w-full  max-w-6xl ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-10">
        
        {/* Left Image with hover zoom */}
        <div className="w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-lg group">
          <Image
            src="/assets/industries/automotive/Automotive1.png"
            alt="Farmers using laptop near tractor"
            fill
            className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-[55%] text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] mb-4 md:mb-6 leading-snug md:leading-tight">
            Supporting the Backbone of Farming Operations
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            In the demanding automotive sector, our products are meticulously engineered to elevate both performance and longevity. 
            We achieve this through the precise management of friction and a deep, in-depth application of tribology knowledge – 
            the science of interacting surfaces in relative motion. Our solutions go beyond basic lubrication; they are designed 
            to control wear, friction, and lubrication at a microscopic level. Our products ensure significantly smoother operation, 
            drastically reduced wear and tear, and enhanced mechanical efficiency. Ultimately, this translates directly into the 
            development of safer, more reliable, and higher-performing vehicles for both manufacturers and end-users alike.
          </p>
        </div>
      </div>
    </section>
  );
}
