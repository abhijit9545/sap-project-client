'use client';
import React from 'react';
import Image from 'next/image';

export default function Certifications() {
  return (
    <section className="bg-[#D9D9D9]/30 py-12 w-full max-w-6xl px-4 flex flex-col items-center">
      <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-12">Certifications</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-15 gap-y-6">
        {[
          { src: '/assets/about/certificate1.jpg', title: 'IATF 16949:2016' },
          { src: '/assets/about/certificate2.jpg', title: 'ISO 9001 : 2015' },
          { src: '/assets/about/certificate3.jpg', title: 'ISO 9001 : 2015' },
          { src: '/assets/about/certificate4.jpg', title: 'ISO 9001 : 2015' },
        ].map((cert, idx) => (
          <div key={idx} className="flex flex-col items-center text-center">
            <div className="relative w-[220px] h-[310px] border-2 border-[#FACC48] rounded-md overflow-hidden shadow-sm transition-transform duration-300 hover:scale-105">
              <Image
                src={cert.src}
                alt={cert.title}
                fill
                className="object-cover"
              />
            </div>
            <p className="mt-4 bg-[#FACC48] text-black font-semibold px-6 py-1 rounded shadow-sm min-w-[180px] text-center">

              {cert.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
