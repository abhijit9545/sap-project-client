"use client";
import React from "react";
import Image from "next/image";

export default function LappingSuperfinishing() {
  return (
    <section className="relative w-full bg-gray-900 text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/assets/technology/lapping.webp" // <-- replace with your background image path
          alt="Lapping and Superfinishing"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FACC48] mb-8">
          Lapping & Superfinishing
        </h2>

        <div className="space-y-6 text-base md:text-lg leading-relaxed">
          <p>
            SAP Parts' lapping and superfinishing capabilities represent a key
            expertise, particularly for the production of highly reliable metal
            face seals. This advanced multi-stage process refines the surface
            characteristics of components to achieve a level of precision that
            is essential for flawless sealing, a capability born from decades of
            dedicated research and hands-on experience in the field.
          </p>

          <p>
            This unparalleled expertise is embodied in SAP Parts' self-made
            Special Purpose Lapping Machines (SPLMs), which are engineered
            through a proprietary, time-tested process to deliver predictable
            and repeatable surface properties with exceptional consistency.
            These machines are custom-built and fine-tuned for the specific
            materials and geometries of our components, making our process truly
            unique and inimitable.
          </p>

          <p>
            The outcome of these precise processes is a seal with meticulously
            controlled surface properties. These attributes—including Roughness,
            Flatness, and Bearing Ratio—are achieved with great accuracy and
            skill for the seals to perform predictably. By controlling these key
            parameters through their proprietary SPMs and time-tested methods,
            SAP Parts can deliver lapped seals that provide the highest level of
            performance and reliability in the industry.
          </p>
        </div>
      </div>
    </section>
  );
}
