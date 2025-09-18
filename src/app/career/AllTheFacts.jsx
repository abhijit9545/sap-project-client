'use client';
import React from 'react';

export default function AllTheFacts() {
  return (
    <section className="bg-white py-20 w-full px-4 -mt-10 flex justify-center max-w-6xl mx-auto">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* Left Text Section */}
        <div className="text-left mt-6">
          <h2 className="text-4xl sm:text-4xl font-bold text-[#363636] mb-6 whitespace-normal sm:whitespace-nowrap">
            All the facts – Lipsum generator
          </h2>
          <p className="text-[#363636] text-base mb-4 sm:mb-6">
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
            galley of type and scrambled it to make a type ...
          </p>
          <p className="text-[#363636] text-base">
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
            galley of type and scrambled it to make a type ...
          </p>
        </div>

        {/* Right Contact Form */}
        <div className="bg-[#0E509E] text-white rounded-lg shadow-lg p-6 sm:p-8 w-full lg:ml-0 max-w-6xl">
          <h2 className="text-[#facc48] font-bold text-3xl sm:text-4xl mb-6 whitespace-normal sm:whitespace-nowrap text-center lg:text-left">
            Get Your Quote Today!
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Mobile*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              placeholder="Requirement*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              rows={4}
            ></textarea>
            <button
              type="submit"
              className="bg-[#facc48] hover:bg-white text-[#363636] text-sm font-semibold px-4 py-2 rounded w-full transition duration-200"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
