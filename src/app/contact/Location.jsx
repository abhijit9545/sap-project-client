"use client";

import React, { useState } from "react";
import { MdPhone, MdLocationOn, MdEmail } from "react-icons/md";

const OfficeLocations = () => {
  const [selected, setSelected] = useState("India");

  const addresses = {
    India: {
      title: "SAP Parts Pvt. Ltd.",
      address:
        "Gat.No.1087/04, Pune-Nagar-Pimple Jagtap Road, Sanaswadi, Tal.Shirur, Maharashtra 412208, INDIA.",
      contacts: [
        {
          title: "Sales and Marketing",
          phone: "+91 - 9561562597 / 9225546956",
          email: "sales@sapparts.com",
        },
        {
          title: "Visa and Consulate Services",
          phone: "+91 - 9561562597 / 9225546956",
          email: "sales@sapparts.com",
        },
        {
          title: "Human Resource",
          phone: "+91 - 9822171240",
          email: "admin@sapparts.com",
        },
        {
          title: "Purchasing",
          phone: "+91 - 9975684469",
          email: "purchase@sapparts.com",
        },
      ],
    },
    Europe: {
      title: "SAP Parts-Europe GMBH.",
      address: "Johannes Orlowski Lucasstr. 24, 51379 Leverkusen, Germany",
      phone1: "+33 1 23 45 67 89",
      phone2: "+33 6 78 90 12 34",
      email1: "purchase@sapparts.com",
      email2: "purchase@sapparts.com",
    },
    America: {
      canadaTitle: "Grizzly Supplies Ltd.",
      canadaAddress: "19269, 96th Ave Surrey, BC V4N 4C4",
      usaTitle: "Grizzly Supplies - USA",
      usaAddress: "17300 West Valley Hwy Tukwila, WA, 98188",
      phone: "1-877-505-0155 (Toll Free)",
      email: "purchase@sapparts.com",
    },
  };

  const locations = ["India", "Europe", "America"];

  return (
    <section className="bg-[#f5f5f5] py-12 w-full max-w-6xl px-4 text-center">
      <h2 className="text-3xl font-semibold text-[#0E509E] mb-10">Our Locations</h2>

      {/* Location Buttons */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        {locations.map((loc) => (
          <button
            key={loc}
            onClick={() => setSelected(loc)}
            className="relative w-70 h-70 rounded-lg shadow-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#0E509E] transition duration-300 border-none"
          >
            <img
              src={`/assets/contact/${loc.toLowerCase()}.jpg`}
              alt={`${loc} Office`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {selected !== loc && (
              <div className="absolute inset-0 bg-white/60 z-10 transition duration-300 rounded-lg" />
            )}
            <div className="absolute bottom-0 w-full text-white text-center py-3 font-semibold z-20">
              {loc}
            </div>
          </button>
        ))}
      </div>

      {/* Selected Location Info */}
      <div className="bg-white p-6 rounded-xl max-w-4xl mx-auto shadow-md text-[#363636] text-sm sm:text-base">
        {selected === "Europe" ? (
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2 text-[#0E509E] font-semibold text-lg">
              <MdLocationOn className="text-yellow-400 text-xl" />
              <span>{addresses.Europe.title}</span>
            </div>
            <p>{addresses.Europe.address}</p>

            <div className="flex flex-wrap justify-center gap-12 mt-4">
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-2">
                  <MdPhone className="text-yellow-400 text-xl" />
                  <span>{addresses.Europe.phone1}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MdEmail className="text-yellow-400 text-xl" />
                  <span>{addresses.Europe.email1}</span>
                </div>
              </div>

              <div className="space-y-2 text-left">
                <div className="flex items-center gap-2">
                  <MdPhone className="text-yellow-400 text-xl" />
                  <span>{addresses.Europe.phone2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MdEmail className="text-yellow-400 text-xl" />
                  <span>{addresses.Europe.email2}</span>
                </div>
              </div>
            </div>
          </div>
        ) : selected === "America" ? (
          <div className="space-y-6 text-center">
            <div>
              <h3 className="text-[#0E509E] text-xl font-semibold">
                {addresses.America.canadaTitle}
              </h3>
              <p>{addresses.America.canadaAddress}</p>
            </div>
            <div>
              <h3 className="text-[#0E509E] text-xl font-semibold">
                {addresses.America.usaTitle}
              </h3>
              <p>{addresses.America.usaAddress}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 mt-4">
              <div className="flex items-center gap-2">
                <MdPhone className="text-yellow-400 text-xl" />
                <span>{addresses.America.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MdEmail className="text-yellow-400 text-xl" />
                <span>{addresses.America.email}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2 text-[#0E509E] font-semibold text-lg">
              <MdLocationOn className="text-yellow-400 text-xl" />
              <span>{addresses.India.title}</span>
            </div>
            <p className="mb-6">{addresses.India.address}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left px-4">
              {addresses.India.contacts.map((contact, idx) => (
                <div key={idx}>
                  <h3 className="text-[#0E509E] font-bold mb-2">{contact.title} :</h3>
                  <div className="flex items-center gap-2 mb-1">
                    <MdPhone className="text-yellow-400 text-xl" />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MdEmail className="text-yellow-400 text-xl" />
                    <span>{contact.email}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default OfficeLocations;
