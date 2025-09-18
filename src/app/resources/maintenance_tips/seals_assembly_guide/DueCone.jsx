import React from "react";
import Image from "next/image";

const StepByStepSealInstallation = () => {
  const steps = [
    {
      id: 1,
      text: `Arrange Right Duo cone Seal, Installation Tool, Seal-O-Fix Spray,
      Mallet, Lint Free Cloth, etc. as shown below before starting actual
      seal installation in the housing cavity.`,
      img: "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
      alt: "Step 1 - Arrange tools and materials",
    },
    {
      id: 2,
      text: `Check you are using appropriate tool part number and design
      provided by SAP Parts for the Seal. Note: Each seal has a different tool. 
      Check Seal face, O-Ring & housings are clean and free from any mechanical 
      damage, dent, etc.`,
      img: "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
      alt: "Step 2 - Check tool part number and condition",
    },
    {
      id: 3,
      text: `Apply Seal-O-Fix on Seal face and clean the Seal using Lint Free Wipe. Ensure the seal face be thoroughly cleaned and no fine particles of dust should remain on it.`,
      img: "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
      alt: "Step 3 - Clean seal face",
    },
    {
      id: 4,
      text: `Put the O-Ring on the Seal Ramp and check it is properly sleeved, Check there is no skewing or twisting of O-Ring.`,
      img: null, // No image for step 4
    },
    {
      id: 5,
      text: `Hold the O-Ring on the Seal Ramp and engage the Lip of the tool between the gap of O-Ring and seal face inside the circular guide way groove of the Tool.`,
      img: "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
      alt: "Step 5 - Engage lip of the tool",
    },
    {
      id: 6,
      text: `Bring the edges of clamp close to each other and tighten the check nut provided on tool so as to hold the seal firmly in the clamp formed.`,
      img: "/assets/resources/maintenance tips/seals assembly guide/Supporting.png",
      alt: "Step 6 - Tighten the clamp",
    },
    {
      id: 7,
      text: `This makes the Seal Guided in the Install Tool.`,
      img: null, // No image for step 7
    },
  ];

  return (
    <section className="bg-white py-10 px-4 sm:px-6 lg:px-16 max-w-6xl">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl font-bold mb-8 sm:text-3xl">
          Steps By Step Seal Installation:
        </h2>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step) => (
            <div key={step.id} className="space-y-4">
              {/* Step Text */}
              <p className="text-gray-700 text-base sm:text-base leading-relaxed">
                <span className="font-semibold">{step.id}.</span> {step.text}
              </p>

              {/* Step Image - only render if img exists */}
              {step.img && (
                <div className="relative w-full sm:w-1/4 h-16 sm:h-20 md:h-24 mx-auto ml-0">
                  <Image
                    src={step.img}
                    alt={step.alt || ""}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="rounded-md object-cover shadow-md"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepByStepSealInstallation;
