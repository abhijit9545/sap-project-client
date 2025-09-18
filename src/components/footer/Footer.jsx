import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#363636] text-white mt-10 w-full  max-w-6xl">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">

        {/* Column 1: Logo & Description */}
        <div>
          <img
            src="/assets/footer/sap-parts.jpg"
            alt="SAP Parts"
            className="mb-4 w-[150px]"
          />
          <p className="text-sm leading-relaxed">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <FooterColumn
          title="Quick Links"
          links={[
            { label: "Strategy", href: "/strategy" },
            { label: "Technology", href: "/technology" },
            { label: "Resources", href: "/resources" },
            { label: "Sustainability", href: "/sustainability" },
            { label: "About Us", href: "/about" },
            { label: "Career", href: "/career" },
            { label: "Contact Us", href: "/contact" },
          ]}
        />

        {/* Column 3: Industries */}
        <FooterColumn
          title="Industries"
          links={[
            { label: "Agriculture", href: "/industries/agriculture" },
            { label: "Automotive", href: "/industries/automotive" },
            { label: "Construction", href: "/industries/construction" },
            { label: "Defence", href: "/industries/defence" },
            { label: "Industrial", href: "/industries/industrial" },
            { label: "Mining", href: "/industries/mining" },
            { label: "High-Tech", href: "/industries/high-tech" },
          ]}
        />

        {/* Column 4: Products */}
        <FooterColumn
          title="Products"
          links={[
            { label: "Mechanical Face Seals", href: "/product/mechanical_face_seals" },
            { label: "Bushings", href: "/product/bushings" },
            { label: "Sintered Products", href: "/product/sintered_products" },
            { label: "Pump & Valves Components", href: "/product/pump&valves" },
            { label: "SAP Hub Bearings", href: "/product/sap_hub" },
            { label: "Precision Components", href: "/product/precision_components" },
          ]}
        />

        {/* Column 5: Get in Touch */}
        <div>
          <h3 className="text-[#facc48] font-bold text-lg mb-4">Get in Touch</h3>
          <p className="text-sm mb-4">
            <span className="font-bold">Address:</span> Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <p className="text-sm mb-2">
            <span className="font-bold">Phone:</span> +91 12345 12345
          </p>
          <p className="text-sm mb-4">
            <span className="font-bold">Email:</span> sales@sapparts.com
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-4 flex-wrap">
            <SocialIcon href="https://www.facebook.com"><FaFacebookF /></SocialIcon>
            <SocialIcon href="https://www.instagram.com"><FaInstagram /></SocialIcon>
            <SocialIcon href="https://www.youtube.com"><FaYoutube /></SocialIcon>
            <SocialIcon href="https://www.linkedin.com"><FaLinkedinIn /></SocialIcon>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#0E509E] py-3 px-2">
        <p className="text-white text-xs sm:text-sm text-center">
          Designed & Developed By:{" "}
          <span className="font-semibold">VM3 Tech Solutions LLP</span>
        </p>
      </div>
    </footer>
  );
}

/* Footer Column Component */
function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-[#facc48] font-bold text-lg mb-4">{title}</h3>
      <ul className="space-y-2 text-sm">
        {links.map((link, idx) => (
          <li key={idx}>
            <Link
              href={link.href}
              className="hover:text-[#facc48] transition-colors block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Social Icon Component */
function SocialIcon({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#facc48] text-[#424141] hover:bg-white transition rounded-full p-2 w-9 h-9 flex items-center justify-center"
    >
      {children}
    </a>
  );
}
