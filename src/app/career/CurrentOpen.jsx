'use client';
import React from 'react';

const jobs = Array(6).fill({
  title: 'Senior Developer – S/4 Procurement',
  location: 'Bangalore',
  description: 'The Senior Developer – S/4 Procurement role at SAP ....',
});

export default function OpenPositions() {
  return (
    <section className="bg-[#D9D9D9]/30 py-12 w-full max-w-6xl px-4  sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#0E509E]  mb-4">
          Current Open Positions
        </h2>
        <p className="text-[#363636] text-sm sm:text-base max-w-3xl mx-auto">
          Innovation is the USP of SAP Parts. Moreover it is our core value and we intend to proactively employ
          innovative thinking culture in all our operations.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#0E509E]  mb-2">
                {job.title}
              </h3>
              <div className="w-20 border-t-2 border-[#FACC48] mb-4" />
              <p className="text-sm text-[#363636] mb-6">
                <strong>Location :</strong> {job.location}
                <br />
                {job.description}
              </p>
            </div>

            <div className="flex justify-between items-center">
              {/* Apply Now Button */}
              <button className="bg-[#0E509E]  text-white text-sm px-4 py-2 rounded transition duration-300 hover:bg-[#FACC48] hover:text-[#363636]">
                Apply Now
              </button>

              {/* Know More Button */}
              <button className="text-[#FACC48] text-sm font-medium px-4 py-2 rounded transition duration-300 hover:bg-[#0E509E]  hover:text-white">
                Know More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
