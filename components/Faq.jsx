"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Can I start without visiting your office?",
    answer:
      "Yes, just send a voice note or sketch.",
  },
  {
    question: "Is AI safe for home design?",
    answer:
      "Yes. AI drafts; licensed experts approve.",
  },
  {
    question: "Do you handle turnkey projects?",
    answer:
      "Yes, from design to finishing.",
  },
  {
    question: "Do you only build with precast?",
    answer:
      "Precast is our specialty but flexible where needed.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-340 px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto bg-slate-900">
      {/* Title */}
      <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
        <h2 className="text-2xl font-bold md:text-4xl md:leading-tight">
          Your questions, answered
        </h2>
        <p className="mt-1 text-gray-600">
          Answers to the most frequently asked questions.
        </p>
      </div>

      {/* Accordion */}
      <div className="max-w-2xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`rounded-xl p-6 transition ${
                isOpen ? "bg-gray-100" : "bg-white"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                className="flex w-full items-center justify-between gap-x-3 pb-3 text-left font-semibold text-blue-900 md:text-lg hover:text-gray-500 focus:outline-none"
                aria-expanded={isOpen}
              >
                {faq.question}

                {/* Arrow */}
                <svg
                  className={`h-5 w-5 text-gray-600 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>

              {/* Content */}
              <div
                className={`grid transition-all duration-300 ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-gray-800">{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
