"use client";

import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbxkzObZuK7JCRGupAO6bg6v1ghzgi4xjllQVE6gh2UIqvs469fHrbY7EkKZzOYoSgOgSg/exec", // 🔹 Replace with your Web App URL
        {
          method: "POST",
          mode: "no-cors", // Required for Google Apps Script
          body: JSON.stringify(formData),
        }
      );

      setStatus("Message sent successfully!");
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (error) {
      console.error("Error:", error);
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="py-12 w-full max-w-6xl px-4 bg-white">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-10">
        
        {/* Text Section */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0E509E] mb-4">
            Contact Us
          </h2>
          <p className="text-lg sm:text-xl text-black font-bold">
            Let’s start a conversation – we’d love to hear from you!
          </p>
        </div>

        {/* Form Section */}
        <div className="md:w-1/2 w-full bg-gray-100 p-4 sm:p-6 rounded-md shadow">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full px-4 py-2 bg-white rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0E509E] placeholder-black"
            />

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone no."
                required
                className="w-full sm:w-1/2 px-4 py-2 bg-white rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0E509E] placeholder-black"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full sm:w-1/2 px-4 py-2 bg-white rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0E509E] placeholder-black"
              />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows="4"
              required
              className="w-full px-4 py-2 bg-white rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0E509E] placeholder-black"
            ></textarea>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-[#0E509E] font-bold text-white text-sm sm:text-base px-8 py-2 rounded transition duration-300 hover:bg-[#FACC48] hover:text-[#363636]"
              >
                Submit
              </button>
            </div>
          </form>
          {status && <p className="mt-4 text-center text-sm">{status}</p>}
        </div>

      </div>
    </section>
  );
};

export default ContactUs;
