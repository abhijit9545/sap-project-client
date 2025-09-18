import Image from "next/image";

export default function QuoteSection() {
  return (
    <section className="bg-[#F7C948] py-10 px-6 md:px-16 md:py-0  w-full max-w-6xl mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 text-center md:text-left md:-ml-9">
          <h2 className="text-4xl font-bold text-[#0E509E] mb-4">Request a Quote</h2>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 mt-5">
            Let’s Build with Precision
          </h3>
          <p className="text-lg text-gray-900 mb-8">
            Looking for a bushing that resists wear, delivers performance, and
            reduces maintenance? Our engineering team is ready to help you
            customise or select the perfect fit.
          </p>
          <button className="bg-[#0E509E] text-white hover:bg-white hover:text-[#363636]  font-semibold px-5 py-2 text-sm rounded mt-4 transition duration-300">
            Get A Quote
          </button>
        </div>

        <div className="md:w-[600px] md:h-[450px] rounded-xl overflow-hidden shadow-lg md:-mr-7">
  <Image
    src="/assets/product/mechanical_face/Request.png"
    alt="Request a Quote"
    width={600}
    height={450}
    className="w-full h-full object-cover"
  />
</div>

      </div>
    </section>
  );
}
