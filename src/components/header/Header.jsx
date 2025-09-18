"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiChevronDown, FiChevronRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [language, setLanguage] = useState(i18n.language || "en");

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLanguage(lng);
  };

  const navLinks = [
    { name: t("Strategy"), href: "/strategy" },
    {
      name: t("Industries"),
      href: "#",
      subLinks: [
        { name: t("Agriculture"), href: "/industries/agriculture" },
        { name: t("Automotive"), href: "/industries/automotive" },
        { name: t("Construction"), href: "/industries/construction" },
        { name: t("Defence"), href: "/industries/defence" },
        { name: t("Industrial"), href: "/industries/industrial" },
        { name: t("Mining"), href: "/industries/mining" },
        { name: t("High-Tech"), href: "/industries/high-tech" },
      ],
    },
    {
      name: t("Products"),
      href: "#",
      subLinks: [
        { name: "Mechanical Face Seals", href: "/product/mechanical_face_seals" },
        { name: "Bushings", href: "/product/bushings" },
        { name: "Sintered Products", href: "/product/sintered_products" },
        { name: "Pump & Valves Components", href: "/product/pump&valves" },
        { name: "SAP Hub Bearings", href: "/product/sap_hub" },
        { name: "Precision Components", href: "/product/precision_components" },
      ],
    },
    { name: t("Technology & Innovation"), href: "/technology" },
    
    {
      name: t("Resources"),
      href: "#",
      subLinks: [
        {
          name: "Media",
          href: "#",
          subLinks: [
            { name: "Press Release", href: "/resources/media/press-release" },
            { name: "Product Launch", href: "/resources/media/product-launch" },
            { name: "Industry News", href: "/resources/media/industry-news" },
          ],
        },
        {
          name: "Case Study",
          href: "#",
          subLinks: [
            { name: "Client Success 1", href: "/resources/case-study/success-1" },
            { name: "Client Success 2", href: "/resources/case-study/success-2" },
            { name: "Client Success 3", href: "/resources/case-study/success-3" },
          ],
        },
        {
          name: "Maintenance Tips",
          href: "#",
          subLinks: [
            { name: "Seals Assembly Guide", href: "/resources/maintenance_tips/seals_assembly_guide" },
            { name: "Seal-O-Fix", href: "/resources/maintenance_tips/seal-o-fix" },
            { name: "Seal For Rotovator", href: "/resources/maintenance_tips/seal_for_rotavator" },
          ],
        },
      ],
    },
    { name: t("Sustainability"), href: "/sustainability" },
    { name: t("About"), href: "/about" },
    { name: t("Career"), href: "/career" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow w-full  max-w-6xl px-4 -mt-10 flex justify-center">
      <div className="w-full max-w-6xl px-4 flex flex-col lg:flex-row gap-12">
        <div className="flex items-center justify-between py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image src="/assets/home/sap-parts.jpg" alt="SAP Parts" width={120} height={40} priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center ml-5 text-[#0E509E] text-sm font-medium">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.subLinks ? (
                  <span className="px-2 py-1 cursor-pointer flex items-center gap-1 text-[#0E509E] group-hover:text-[#FACC48] hover:text-[#FACC48] transition-colors duration-200">
                    {link.name} <FiChevronDown className="text-sm mt-[1px]" />
                  </span>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-2 py-1 ${
                      pathname === link.href ? "text-[#003d7a]" : ""
                    } hover:text-[#FACC48]`}
                  >
                    {link.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {link.subLinks && (
                  <ul className="absolute top-full left-0 mt-1 bg-white border rounded shadow-sm opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50 min-w-[200px]">
                    {link.subLinks.map((sub) => (
                      <li key={sub.name} className="relative group/sub">
                        {sub.subLinks ? (
                          <>
                            <span className="flex justify-between items-center px-4 py-2 text-sm text-[#0E509E] hover:bg-[#FACC48] hover:text-black cursor-default">
                              {sub.name} <FiChevronRight className="ml-2 text-xs" />
                            </span>
                            <ul className="absolute left-full top-0 mt-0 bg-white border rounded shadow-sm opacity-0 group-hover/sub:opacity-100 invisible group-hover/sub:visible transition-all duration-200 min-w-[200px] z-50">
                              {sub.subLinks.map((deep) => (
                                <li key={deep.name}>
                                  <Link
                                    href={deep.href}
                                    className="block px-4 py-2 text-sm text-[#0E509E] hover:bg-[#FACC48] hover:text-black"
                                  >
                                    {deep.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          <Link
                            href={sub.href}
                            className="block px-4 py-2 text-sm text-[#0E509E] hover:bg-[#FACC48] hover:text-black"
                          >
                            {sub.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Contact Button */}
            <Link href="/contact">
              <button className="ml-2 bg-[#0E509E] text-white px-2 py-0.5 rounded hover:bg-[#FACC48] hover:text-black text-md">
                {t("Contact Us")}
              </button>
            </Link>

            {/* Language Switcher */}
            <div className="hidden md:block ml-2">
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-[#0E509E] text-white py-0.5 rounded text-sm focus:outline-none hover:bg-[#FACC48] hover:text-black"
              >
                <option value="en">English</option>
                <option value="ja">Japanese</option>
                <option value="de">German</option>
              </select>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? (
                <FiX className="text-[#0E509E] text-2xl" />
              ) : (
                <FiMenu className="text-[#0E509E] text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden flex flex-col gap-2 text-[#0E509E] text-sm font-medium bg-white border-t pt-4">
            {navLinks.map((link) => (
              <div key={link.name} className="flex flex-col">
                {link.subLinks ? (
                  <>
                    <span className="px-2 py-2 font-semibold">{link.name}</span>
                    <div className="pl-4 flex flex-col">
                      {link.subLinks.map((sub) => (
                        <div key={sub.name} className="flex flex-col">
                          {sub.subLinks ? (
                            <>
                              <span className="px-2 py-1 font-medium">{sub.name}</span>
                              <div className="pl-4 flex flex-col">
                                {sub.subLinks.map((deep) => (
                                  <Link
                                    key={deep.name}
                                    href={deep.href}
                                    className="px-2 py-1 hover:text-[#FACC48]"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {deep.name}
                                  </Link>
                                ))}
                              </div>
                            </>
                          ) : (
                            <Link
                              href={sub.href}
                              className="px-2 py-1 hover:text-[#FACC48]"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {sub.name}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-2 py-2 ${
                      pathname === link.href ? "text-[#003d7a]" : ""
                    } hover:text-[#FACC48]`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}

            {/* Contact Button */}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <button className="mt-2 bg-[#0E509E] text-white px-3 py-1 rounded hover:bg-[#FACC48] hover:text-black">
                {t("Contact Us")}
              </button>
            </Link>

            {/* Language Switcher */}
            <div className="mt-2">
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-[#0E509E] text-white px-2 py-1 rounded text-sm focus:outline-none hover:bg-[#FACC48] hover:text-black"
              >
                <option value="en">English</option>
                <option value="ja">Japanese</option>
                <option value="ja">German</option>
              </select>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
