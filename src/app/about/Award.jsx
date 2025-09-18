'use client';
import Image from "next/image";

const awards = [
  {
    year: "2015–16 & 2016–17",
    title: "BEML AWARD for Import Substitution of MFS",
    image: "/assets/about/beml.jpg",
  },
  {
    year: "2021",
    title: "Innovation Award from Mahindra & Mahindra",
    image: "/assets/about/mahindra.jpg",
  },
  {
    year: "2023",
    title: "Outstanding Quality Performance Award by M&M",
    image: "/assets/about/farm.jpg",
  },
  {
    year: "2024",
    title: "ACMA Excellence Award Silver Medal for R&D",
    image: "/assets/about/acma.jpg",
  },
];

export default function AwardsSection() {
  return (
    <section className="bg-[#D9D9D9]/30  py-20 w-full max-w-6xl px-4 text-center">
      <h2 className=" w-full max-w-6xl px-4 text-3xl font-bold mb-12" style={{ color: '#0E509E' }}>
        Awards & Recognitions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {awards.map((award, index) => (
          <div key={index} className="flex flex-col items-center space-y-2">
            {/* Image Box (Yellow Border) */}
            <div className="bg-[#D9D9D9]/30 rounded-xl shadow-md border-2 border-[#FACC48] w-full max-w-[220px] h-[300px] relative overflow-hidden">
              <Image
                src={award.image}
                alt={award.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Year and Title */}
            <div
              className="text-white px-4 py-2 rounded-md shadow-md w-full max-w-[220px] text-center"
              style={{ backgroundColor: '#0E509E' }}
            >
              <h3 className="text-xl font-semibold">{award.year}</h3>
              <p className="text-xs font-medium">{award.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
