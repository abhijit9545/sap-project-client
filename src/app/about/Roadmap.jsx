// import Image from "next/image";

// const roadmapData = [
//   {
//     year: "2009",
//     title: "  Metal Face Seals",
//     image: "/assets/about/roadmap1.jpg",
//   },
//   {
//     year: "2011",
//     title: "Alloy Steel Bushings",
//     image: "/assets/about/roadmap2.jpg",
//   },
//   {
//     year: "2021",
//     title: "PM- Sintered Parts",
//     image: "/assets/about/roadmap3.jpg",
//   },
//   {
//     year: "2023-2028",
//     title: "Special Bearings",
//     image: "/assets/about/roadmap4.jpg",
//   },
//   {
//     year: "2023-2028",
//     title: "Agri Hubs",
//     image: "/assets/about/roadmap5.jpg",
//   },
//   {
//     year: "2023-2028",
//     title: "Precision Components",
//     image: "/assets/about/roadmap6.jpg",
//     highlight: true,
//   },
//   {
//     year: "2023-2028",
//     title: "Semiconductor Aggregates",
//     image: "/assets/about/roadmap7.jpg",
//   },
// ];

// export default function ProductRoadmap() {
//   return (
//     <section className="bg-white py-12 w-full max-w-6xl px-4  text-center">
//       <h2 className="text-3xl md:text-4xl font-bold text-[#0E509E] mb-12">
//         Roadmap to 2030
//       </h2>

//       <div className="max-w-6xl mx-auto flex flex-col items-center space-y-10">
//         {/* Row 1 */}
//         <div className="flex justify-center gap-10">
//           <RoadmapCard {...roadmapData[0]} />
//         </div>

//         {/* Row 2 */}
//         <div className="flex justify-center gap-10 flex-wrap">
//           <RoadmapCard {...roadmapData[1]} />
//           <RoadmapCard {...roadmapData[2]} />
//         </div>

//         {/* Row 3 (4 cards) */}
//         <div className="flex justify-center gap-10 flex-wrap">
//           {roadmapData.slice(3).map((item, index) => (
//             <RoadmapCard key={index} {...item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function RoadmapCard({ year, title, image }) {
//   return (
//     <div className="w-44 overflow-hidden ">
//       {/* Image Section */}
//       <div className="relative w-full h-28 bg-white ">
//         <Image
//           src={image}
//           alt={title.trim()}
//           layout="fill"
//           objectFit="contain"
//           className="p-2 border-t border-l border-r border-[#FACC48]"
//         />
//       </div>

//       {/* Year and Title Section with Rounded Bottom */}
//       <div className="rounded-b-md overflow-hidden">
//         {/* Year */}
//         <div className="text-sm font-semibold text-[#0E509E] bg-[#D9D9D9]/30 py-1  border-l border-r border-[#FACC48]">
//           {year}
//         </div>

//         {/* Title */}
//         <div className="w-full text-sm font-semibold py-3 px-2 bg-[#0E509E] rounded-b-full text-white text-center leading-tight min-h-[56px] flex items-center justify-center">
//           {title.trim()}
//         </div>
//       </div>
//     </div>
//   );
// }
import React from 'react';
import Image from 'next/image';

export default function Milestones() {
  return (
    <section className="bg-white py-12 w-full max-w-6xl px-4 flex flex-col items-center">
      <div className="w-full max-w-6xl px-4 flex flex-col lg:flex-row gap-10"></div>
      <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-8">Roadmap to 2030</h2>

      {/* Image Section */}
      <div className="w-full max-w-5xl -mt-5">
        <Image
          src="/assets/about/Roadmap_new.jpg"
          alt="Milestones"
          width={1200}
          height={500}
          className="object-contain w-full h-auto" // ✅ Removed rounded-lg and shadow-md
        />
      </div>
    </section>
  );
}
