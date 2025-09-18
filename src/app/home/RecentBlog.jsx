'use client';
import React from 'react';
import Image from 'next/image';

export default function RecentBlog() {
  return (
    <section className="bg-[#D9D9D9]/30 py-16 sm:py-20 w-full px-4 -mt-10 flex justify-center  max-w-6xl">
      <div className="w-full max-w-6xl">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0E509E] text-center mb-4">
          Recent Blogs
        </h2>

        {/* Description */}
        <p className="text-[#363636] text-sm sm:text-base md:text-lg text-center leading-relaxed max-w-3xl mx-auto mb-12">
          Innovation is the USP of SAP Parts. Moreover, it is our core value and we intend to proactively employ
          innovative thinking culture in all our operations.
        </p>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Manufacturer-Designer-OEM Supplier',
              img: '/assets/home/manufacturer.jpg',
              alt: 'Manufacturer-Designer',
              desc: 'Innovation is the USP of SAP Parts. Moreover it is our core value and we intend to proactively employ...',
            },
            {
              title: 'OEM Supplier & Innovation Leader',
              img: '/assets/home/manufacturer.jpg',
              alt: 'OEM Supplier',
              desc: 'SAP Parts pioneers innovative processes and reliable delivery for global OEMs across industries...',
            },
            {
              title: 'Inside SAP: Innovation in Motion',
              img: '/assets/home/manufacturer.jpg',
              alt: 'Innovation Insight',
              desc: 'Discover how SAP Parts integrates design, engineering, and customer focus to drive product breakthroughs...',
            },
          ].map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow-md overflow-hidden flex flex-col justify-between group rounded-md"
            >
              {/* Blog Image */}
              <div className="w-full h-48 sm:h-56 md:h-60 overflow-hidden">
                <Image
                  src={blog.img}
                  alt={blog.alt}
                  width={400}
                  height={240}
                  className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:brightness-105"
                />
              </div>

              {/* Blog Content */}
              <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl md:text-2xl text-[#0E509E] mb-2">{blog.title}</h3>
                <hr className="border-t-2 border-[#facc48] mb-4 w-2/3 sm:w-[300px] mx-auto" />
                <p className="text-[#363636] text-sm sm:text-base text-start mb-6">
                  {blog.desc}
                </p>

                <div className="mt-auto flex justify-start">
                  <button className="bg-[#facc48] hover:bg-[#0E509E] hover:text-white text-[#363636] font-semibold px-4 sm:px-6 py-2 text-sm sm:text-base rounded transition duration-300">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
