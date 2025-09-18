import React from 'react';

export default function MissionVision() {
  return (
    <section className="bg-[#D9D9D9]/30 py-12 w-full max-w-6xl px-4 flex justify-center">
      <div className="w-full max-w-6xl px-4">
        <h2 className="text-4xl font-bold text-[#0E509E] text-center mb-12">Mission & Vision</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10">

          {/* Vision Card */}
          <div className="bg-[#0E509E] text-white p-8 rounded-md w-[350px] h-[400px] text-center flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Vision</h3>
              <p className="text-base leading-relaxed">
                By 2030, our aim is to establish ourselves as the foremost provider of engineering
                solutions worldwide, offering sustainable value to society. We are dedicated to
                fostering technological advancements that enrich lives, while also prioritizing
                environmental responsibility and striving to alleviate its impact.
              </p>
            </div>
          </div>

          {/* Mission Card with heading on top and centered paragraph */}
          <div className="bg-[#0E509E] text-white p-8 rounded-md w-[350px] h-[400px] text-center flex flex-col">
            {/* Heading stays at top */}
            <h3 className="text-2xl font-bold mb-4">Mission</h3>
            
            {/* Centered paragraph */}
            <div className="flex-grow flex items-center justify-center">
              <p className="text-base leading-relaxed">
                To assist customers in enhancing their offerings through innovative, sustainable
                solutions, and exceptional agile services.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
