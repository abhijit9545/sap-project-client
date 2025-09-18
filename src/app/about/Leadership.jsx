import React from 'react';

export default function Leadership() {
  const leaders = [
    { title: 'Mr. Ayushman', image: '/assets/about/leader1.jpg' },
    { title: 'Ms. Priya', image: '/assets/about/leader2.jpg' },
    { title: 'Ms. Riya', image: '/assets/about/leader3.jpg' },
    { title: 'Ms. Ananya', image: '/assets/about/leader2.jpg' },
  ];

  return (
    <section className="bg-white py-12 w-full max-w-6xl px-4 flex justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-12">
          Leadership
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="relative w-[220px] h-[300px] rounded-md overflow-hidden group shadow-lg transition-shadow duration-300 hover:shadow-2xl"
            >
              {/* Image with Zoom Effect */}
              <img
                src={leader.image}
                alt={leader.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Name Label */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
                <span className="bg-white text-[#0E509E] font-semibold text-sm py-2 w-[200px] block text-center rounded shadow-md">
                  {leader.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
