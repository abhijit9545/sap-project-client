'use client';
import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Industries() {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const industries = [
    { title: 'Construction', image: '/assets/home/construction.jpg' },
    { title: 'Mining', image: '/assets/home/mining.jpg' },
    { title: 'Industrial', image: '/assets/home/industrial.jpg' },
    { title: 'Agriculture', image: '/assets/home/agriculture.jpg' },
    { title: 'Automotive', image: '/assets/home/automotivescrol.png' },
    { title: 'High-Tech', image: '/assets/home/high-tech.png' },
    { title: 'Defence', image: '/assets/home/defence.png' },
  ];

  // responsive card width
  const cardWidth = typeof window !== "undefined" && window.innerWidth < 640 ? 220 : 250;

  const scroll = (direction) => {
    setCurrentIndex((prevIndex) => {
      if (direction === 'left') {
        return prevIndex === 0 ? industries.length - 1 : prevIndex - 1;
      } else {
        return prevIndex === industries.length - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  // Auto-slide with different speed at the last image
  useEffect(() => {
    const intervalTime = currentIndex === industries.length - 1 ? 500 : 1500;
    const interval = setInterval(() => {
      scroll('right');
    }, intervalTime);

    return () => clearInterval(interval);
  }, [currentIndex]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth',
      });
    }
  }, [currentIndex, cardWidth]);

  return (
    <section className="bg-white py-10 sm:py-16 md:py-20 w-full px-2 sm:px-4 -mt-6 sm:-mt-10  max-w-6xl">
      <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 relative">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] text-center mb-2">
          Industries We Serve
        </h2>
        <p className="text-[#363636] max-w-3xl mx-auto text-center text-xs sm:text-sm md:text-base mb-6">
          We proudly cater to a wide range of industries with tailored solutions that drive performance and innovation.
        </p>

        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 text-blue-500 z-30 hidden sm:block"
        >
          <ChevronLeft size={40} className="md:w-12 md:h-12" />
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-blue-500 z-30 hidden sm:block"
        >
          <ChevronRight size={40} className="md:w-12 md:h-12" />
        </button>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-hidden pb-4 scroll-smooth"
        >
          {industries.map((industry, index) => (
            <div
              key={index}
              className="relative min-w-[180px] sm:min-w-[220px] md:min-w-[250px] h-[220px] sm:h-[260px] md:h-[300px] rounded-md shadow-md overflow-hidden bg-black group flex-shrink-0"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${industry.image})` }}
              ></div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent z-10" />

              <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 w-[160px] sm:w-[200px] h-[36px] sm:h-[40px] overflow-hidden z-20">
                <button
                  className="w-full absolute top-0 left-0 bg-white text-[#0E509E] font-bold text-xs sm:text-sm py-2 rounded shadow text-center
                  transition-all duration-300 group-hover:-translate-x-full group-hover:opacity-0 z-10"
                >
                  {industry.title}
                </button>
                <button
                  className="w-[100px] sm:w-[120px] absolute top-0 left-[160px] sm:left-[200px] bg-[#facc48] text-[#363636] hover:bg-[#0E509E] hover:text-white font-semibold text-xs sm:text-sm py-2 rounded shadow text-center
                  transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:opacity-100 opacity-0 z-20"
                >
                  Know More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
      