import React from "react";

const FoundationSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 text-center  max-w-6xl ">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0E509E] mb-6 sm:mb-8">
          The Foundation of Everything We Do
        </h2>

        {/* First Paragraph */}
        <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed text-justify sm:text-center">
          At Sapparts, engineering is not just a process—it is the foundation of
          our identity. With decades of experience in precision manufacturing,
          we have built a reputation for delivering components that are not only
          reliable but also trusted by industries worldwide. Engineering
          excellence is our promise, ensuring that every solution we deliver is
          crafted with care, accuracy, and innovation. We believe innovation
          should never be innovation for its own sake. True innovation begins by
          listening to customers, understanding their unique challenges, and
          designing solutions that truly make a difference.
        </p>

        {/* Second Paragraph */}
        <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed mt-6 text-justify sm:text-center">
          For us, customers are not just buyers—they are partners in shaping
          better, smarter, and more efficient products. Sustainability is more
          than a responsibility—it’s a mindset. We are committed to building
          products and processes that contribute to a better tomorrow. For us,
          sustainability and longevity go hand in hand: by making products that
          last longer, we reduce waste, conserve resources, and support a
          greener future. Our reach is global—but our approach is local. We
          combine the strength of international expertise with the trust of
          local relationships. This dual focus ensures that our customers
          receive world-class products backed by personalized support wherever
          they are.
        </p>
      </div>
    </section>
  );
};

export default FoundationSection;
