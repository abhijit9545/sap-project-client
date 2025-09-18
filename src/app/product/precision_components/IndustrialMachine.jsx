import React from "react";
import Image from "next/image"; // If you're using Next.js

export default function IndustrialMachineryImage() {
  return (
    <section className="bg-white py-12 w-full max-w-6xl px-4 flex justify-center items-center">
            <div className="w-full max-w-6xl px-4 mt-10">
              <Image
                src="/assets/product/precision_component/banner2.jpg"
                alt="Hero"
                width={1200}
                height={600}
                className="mx-auto -mt-12"
                priority
              />
            </div>
          </section>
  );
}
