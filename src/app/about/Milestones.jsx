import React from 'react';
import Image from 'next/image';

export default function Milestones() {
  return (
    <section className="bg-white py-12 w-full px-4 flex flex-col items-center max-w-6xl">
      <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-8">
        Milestones
      </h2>

      {/* Image Section */}
      <div className="w-full max-w-5xl">
        <Image
          src="/assets/about/milestones1.png"
          alt="Milestones"
          width={1200}
          height={500}
          className="object-contain w-full h-auto"
          sizes="(max-width: 640px) 100vw, 
                 (max-width: 1024px) 90vw, 
                 1200px"
          priority
        />
      </div>
    </section>
  );
}
