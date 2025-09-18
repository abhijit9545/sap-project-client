'use client';
import React, { useState } from 'react';

export default function AllTheFacts() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    requirement: "",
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
        "https://script.google.com/macros/s/AKfycbwMPy39UjOSk98nlpdYndIgUm-u_ourGhtnDAGQ5rSck3RiQ-uW_AhP2LOLUU_4aEBVAA/exec", // 🔴 replace with your Google Apps Script Web App URL
        {
          method: "POST",
          mode: "no-cors", // prevents CORS issues
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      setStatus("✅ Message Sent Successfully!");
      setFormData({ name: "", mobile: "", email: "", requirement: "" });
    } catch (error) {
      console.error("Error!", error.message);
      setStatus("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <section className="bg-white py-20 w-full px-4 -mt-10 flex justify-center max-w-6xl mx-auto">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* Left Text Section */}
        <div className="text-left mt-6">
          <h2 className="text-4xl sm:text-4xl font-bold text-[#363636] mb-6 whitespace-normal sm:whitespace-nowrap">
            All the facts – Lipsum generator
          </h2>
          <p className="text-[#363636] text-base mb-4 sm:mb-6">
            Lorem Ipsum has been the industry's standard dummy
text ever since the 1500s, when an unknown printer took a
galley of type and scrambled it to make a type ...
          </p>
          <p className="text-[#363636] text-base">
            Lorem Ipsum has been the industry's standard dummy
text ever since the 1500s, when an unknown printer took a
galley of type and scrambled it to make a type ...
          </p>
        </div>

        {/* Right Contact Form */}
        <div className="bg-[#0E509E] text-white rounded-lg shadow-lg p-6 sm:p-8  mx-auto lg:ml-0 w-full max-w-6xl px-4 ">
          <h2 className="text-[#facc48] font-bold text-3xl sm:text-4xl mb-6 text-center lg:text-left ">
            Get Your Quote Today!
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <textarea
              name="requirement"
              value={formData.requirement}
              onChange={handleChange}
              placeholder="Requirement*"
              className="w-full px-4 py-3 rounded bg-[#0E509E] border border-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              rows={4}
              required
            ></textarea>
            <button
  type="submit"
  className="mx-auto block bg-[#facc48] text-[#363636] font-medium py-2 px-6 sm:px-8 text-sm sm:text-base rounded-md transition-all duration-300 transform hover:scale-105 hover:shadow-lg  hover:text-[#363636]"
>
  Send Message
</button>

          </form>

          {/* Status message */}
          {status && <p className="mt-4 text-center text-sm">{status}</p>}
        </div>
      </div>
    </section>
  );
}
