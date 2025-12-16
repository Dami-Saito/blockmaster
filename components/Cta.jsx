"use client";

import React from "react";

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-16 sm:py-20 lg:py-24">
      {/* subtle gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-900/20 via-transparent to-blue-900/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Heading */}
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to build your home?
          </h2>

          {/* Subtext */}
          <p className="mt-5 text-lg text-gray-300">
            From concept to completion, Petra helps you design and build with
            confidence — faster, smarter, and fully tailored to you.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Primary CTA */}
            <a
              href="#"
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-700 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:bg-blue-800 sm:w-auto"
            >
              Start Your Home Design Now
            </a>

            {/* Secondary CTA */}
            <a
              href="#"
              className="inline-flex w-full items-center justify-center rounded-md border border-blue-500 px-8 py-4 text-base font-semibold text-blue-400 transition-all duration-200 hover:bg-blue-500 hover:text-white sm:w-auto"
            >
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
