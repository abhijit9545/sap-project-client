'use client';
import React from 'react';
import Image from 'next/image';

export default function WeCare() {
  const cards = [
    { title: 'Education', number: '01' },
    { title: 'Healthcare', number: '02' },
    { title: 'Environment', number: '03' },
    { title: 'Community', number: '04' },
  ];

  return (
    <section className="bg-white py-20 w-full px-4 -mt-10 flex justify-center  max-w-6xl">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#0E509E] text-center mb-4">
          "We Care. We Contribute."
        </h2>
        <p className="text-[#363636] text-center text-sm sm:text-base max-w-3xl mx-auto mb-12">
          This handy tool helps you create dummy text for all your layout needs. We are gradually adding new content and features.
        </p>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center items-center">
          {/* Card 1 */}
          {cards.slice(0, 1).map((card, index) => (
            <div
              key={index}
              className="relative bg-gray-50 shadow-md p-4 w-full max-w-[280px] h-[250px] flex flex-col justify-between text-start mx-auto"
            >
              <div className="absolute top-2 right-2 text-[#facc48] text-5xl font-bold opacity-40 blur-[0.5px] pointer-events-none">
                {card.number}
              </div>

              <h3 className="text-lg font-semibold text-[#0E509E] mb-2">{card.title}</h3>
              <p className="text-[#363636] text-sm mt-5 mb-4">
                This handy tool helps you create dummy text for all your layout needs. We are gradually adding new content.
              </p>
              <button className="bg-[#facc48] text-[#363636] font-semibold px-4 py-2 text-sm rounded self-start mt-auto transition-all duration-300 hover:bg-[#0E509E] hover:text-white hover:scale-105">
                Read More
              </button>
            </div>
          ))}

          {/* Center Image */}
          <div className="flex justify-center items-center sm:row-span-2 lg:row-span-2 -mt-5 group overflow-hidden order-last lg:order-none">
            <Image
              src="/assets/home/we-care.jpg"
              alt="We Care"
              width={300}
              height={200}
              className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
            />
          </div>

          {/* Cards 2-4 */}
          {cards.slice(1).map((card, index) => (
            <div
              key={index}
              className="relative bg-gray-50 shadow-md p-4 w-full max-w-[280px] h-[250px] flex flex-col justify-between text-start mx-auto"
            >
              <div className="absolute top-2 right-2 text-[#facc48] text-5xl font-bold opacity-40 blur-[0.5px] pointer-events-none">
                {card.number}
              </div>

              <h3 className="text-lg font-semibold text-[#0E509E] mb-2">{card.title}</h3>
              <p className="text-[#363636] text-sm mt-5 mb-4">
                This handy tool helps you create dummy text for all your layout needs. We are gradually adding new content.
              </p>
              <button className="bg-[#facc48] text-[#363636] font-semibold px-4 py-2 text-sm rounded self-start mt-auto transition-all duration-300 hover:bg-[#0E509E] hover:text-white hover:scale-105">
                Read More
              </button>
            </div>
          ))}
        </div>

        {/* Know More Button */}
        <div className="text-center mt-8">
          <button className="bg-[#facc48] text-[#363636] font-semibold px-6 py-3 text-base rounded transition-all duration-300 hover:bg-[#0E509E] hover:text-white hover:scale-105">
            Know More
          </button>
        </div>
      </div>
    </section>
  );
}
