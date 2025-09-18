import React from "react";
import Image from "next/image"; // If you're using Next.js

export default function IndustrialMachineryImage() {
  return (
    <section className="bg-white py-12 w-full px-4 flex justify-center items-center">
      <div className="w-full max-w-6xl mt-10 relative">
        <Image
          src="/assets/product/mechanical_face/banner2.jpg"
          alt="Hero"
          fill
          className="object-contain md:object-cover mx-auto -mt-12 rounded-lg"
          priority
        />
      </div>
    </section>
  );
}
