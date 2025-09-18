"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

// Banner path mapping
const bannerImageMap = {
  "/": "/assets/home/hero_machine.jpg",
  "/strategy": "/assets/strategy/banner.jpg",

  "/industries/agriculture": "/assets/industries/agriculture/agriculturebanner.jpg",
  "/industries/automotive": "/assets/industries/automotive/AutomotiveBanner.png",
  "/industries/construction": "/assets/industries/construction/ConstructionBanner.png",
  "/industries/defence": "/assets/industries/defence/DefenceBanner.png",
  "/industries/industrial": "/assets/industries/industrial/IndustrialBanner.png",
  "/industries/mining": "/assets/industries/mining/MiningBanner.png",
  "/industries/high-tech": "/assets/industries/high-tech/Hi-TechBanner.png",

  "/product/mechanical_face_seals": "/assets/product/mechanical_face/banner1.jpg",
  "/product/bushings": "/assets/product/bushing/bushingbanner.jpg",
  "/product/sintered_products": "/assets/career/CareerBannerText.png",
  "/product/pump&valves": "/assets/product/pump&valves/pump&valves.jpg",
  "/product/sap_hub": "/assets/product/sap_hub/saphub.jpg",
  "/product/precision_components": "/assets/product/precision_component/precisionbanner.jpg",

  "/technology": "/assets/technology/CastingProcess.png",

  "/resources/media/press-release": "/assets/banners/pressrelease.png",
  "/resources/media/product-launch": "/assets/banners/productlaunch.png",
  "/resources/media/industry-news": "/assets/banners/industrynews.png",

  "/resources/case-study/success-1": "/assets/banners/case1.png",
  "/resources/case-study/success-2": "/assets/banners/case2.png",
  "/resources/case-study/success-3": "/assets/banners/case3.png",

  "/MaintenanceTips/SealsAssemblyGuide": "/public/assets/",
  "/maintenance tips/seal-o-fix": "/assets/home/homeBanner.png",
  "/MaintenanceTips/SealForRotovator": "/assets/home/homeBanner.png",

  "/sustainability": "/assets/sustainability/banner.jpg",
  "/about": "/assets/about/hero_machine.jpg",
  "/career": "/assets/career/2CareerBanner.png",
  "/contact": "/assets/contact/contactbanner.jpg",
};

export default function BannerImage() {
  const pathname = usePathname();

  // Match longest path first
  const matchedPath = Object.keys(bannerImageMap)
    .sort((a, b) => b.length - a.length) // Important
    .find((path) => pathname.startsWith(path));

  const bannerSrc = bannerImageMap[matchedPath] || "/assets/banners/default.png";

  return (
    

      <section className="bg-white py-12 w-full max-w-6xl px-4 flex justify-center items-center">
        <div className="w-full max-w-6xl px-4 mt-10">
          <Image
            src={bannerSrc}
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