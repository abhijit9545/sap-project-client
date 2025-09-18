'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'Do you offer custom gearing for tractor manufacturers?',
    answer:
      'This handy tool helps you create dummy text for all your layout needs. We are gradually adding new content and expanding options.',
  },
  {
    question: 'What industries do you supply parts for?',
    answer:
      'We supply high-quality parts for agriculture, construction, mining, and other industrial applications.',
  },
  {
    question: 'Can you provide customized designs?',
    answer:
      'Yes, we specialize in customized component design and engineering tailored to specific customer needs.',
  },
  {
    question: 'How do I place a bulk order?',
    answer:
      'You can contact our sales team via the contact form. We’ll assist with product selection and bulk order pricing.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-[#363636] w-full  max-w-6xl ">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#0E509E] mb-3">
          FAQs
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-center text-[#363636] mb-8 sm:mb-12">
          Any Question? Look Here:
        </p>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg bg-[#D9D9D9]/30 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 text-left text-base sm:text-lg font-medium text-[#363636] hover:bg-gray-200 transition"
              >
                <span>{faq.question}</span>
                <span className="bg-[#FACC48] p-1.5 sm:p-2 rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <ChevronUp className="text-white w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <ChevronDown className="text-white w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-4 sm:px-6 pb-3 sm:pb-4 text-sm sm:text-base text-[#363636]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
