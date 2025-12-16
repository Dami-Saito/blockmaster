'use client'

import React, { useState } from 'react';

const HeroSection = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative bg-slate-900">
      <div className="absolute bottom-0 right-0 overflow-hidden lg:inset-y-0 opacity-10">
        <img 
          className="w-auto h-full" 
          src="https://d33wubrfki0l68.cloudfront.net/1e0fc04f38f5896d10ff66824a62e466839567f8/699b5/images/hero/3/background-pattern.png" 
          alt="" 
        />
      </div>

      <header className="relative py-4 md:py-6">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="shrink-0">
              <a 
                href="/" 
                className="flex rounded outline-none focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
              >
                <h3 className=' '>Blockmaster</h3>
              </a>
            </div>

            <div className="flex lg:hidden">
              <button 
                type="button" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white"
              >
                <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:ml-16 lg:items-center lg:justify-center lg:space-x-10">
              <div className="flex items-center space-x-12">
                <a 
                  href="#features" 
                  className="text-base font-medium text-gray-300 transition-all duration-200 rounded focus:outline-none hover:text-white focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Features
                </a>

                <a 
                  href="#pricing" 
                  className="text-base font-medium text-gray-300 transition-all duration-200 rounded focus:outline-none hover:text-white focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Pricing
                </a>

                <a 
                  href="#automation" 
                  className="text-base font-medium text-gray-300 transition-all duration-200 rounded focus:outline-none hover:text-white focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Automation
                </a>
              </div>

              <div className="w-px h-5 bg-gray-600"></div>

              <a 
                href="#login" 
                className="text-base font-medium text-gray-300 transition-all duration-200 rounded focus:outline-none hover:text-white focus:ring-1 focus:ring-blue-500 focus:ring-offset-2"
              >
                Login
              </a>

              <a
                href="#signup"
                className="px-5 py-2 text-base font-semibold leading-7 text-blue-500 transition-all duration-200 bg-transparent border border-blue-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white"
              >
                Create free account
              </a>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
              <div className="absolute top-full left-0 w-full bg-slate-800 lg:hidden shadow-xl z-50">
                <div className="px-4 py-6 space-y-4">
                  <a 
                    href="#features" 
                    className="block text-base font-medium text-gray-300 transition-all duration-200 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Features
                  </a>

                  <a 
                    href="#pricing" 
                    className="block text-base font-medium text-gray-300 transition-all duration-200 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Pricing
                  </a>

                  <a 
                    href="#automation" 
                    className="block text-base font-medium text-gray-300 transition-all duration-200 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Automation
                  </a>

                  <div className="w-full h-px bg-gray-600 my-4"></div>

                  <a 
                    href="#login" 
                    className="block text-base font-medium text-gray-300 transition-all duration-200 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                  </a>

                  <a
                    href="#signup"
                    className="block text-center px-5 py-3 text-base font-semibold text-blue-500 transition-all duration-200 bg-transparent border border-blue-500 rounded-xl hover:bg-blue-500 hover:text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Create free account
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="relative py-12 sm:py-16 lg:pt-20 lg:pb-36">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 gap-y-8 lg:items-center lg:grid-cols-2 sm:gap-y-20 xl:grid-cols-5">
            <div className="text-center xl:col-span-2 lg:text-left md:px-16 lg:px-0">
              <div className="max-w-sm mx-auto sm:max-w-md md:max-w-full">
                <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight">
                Build Your Dream Home in Nigeria – Faster, Stronger, Smarter.
                </h1>

                <div className="mt-8 lg:mt-12 lg:flex lg:items-center">

                  <p className="mt-4 text-lg text-gray-300 lg:mt-0 lg:ml-4">
                  Use your voice, a sketch, or a simple idea, and <span className="font-bold text-white">Petra</span> will turn it into a beautiful, AI‑designed precast home your family will love.
                  </p>
                </div>
              </div>

              <div className="mt-8 sm:flex sm:items-center sm:justify-center lg:justify-start sm:space-x-5 lg:mt-12">
                <a
                  href="#get-feedback"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-blue-700 border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:bg-blue-800"
                >
                  Start Your Home Design
                </a>

                <a
                  href="#download"
                  className="inline-flex items-center justify-center px-4 py-4 mt-4 text-lg font-bold text-blue-500 transition-all duration-200 bg-transparent border border-blue-500 sm:mt-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 hover:bg-blue-500 hover:text-white focus:bg-blue-500 focus:text-white"
                >
                  <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                  </svg>
                  Book a Free Consultation
                </a>
              </div>
            </div>

            <div className="xl:col-span-3">
              <img 
                className="w-full mx-auto scale-110" 
                src="https://d33wubrfki0l68.cloudfront.net/29c501c64b21014b3f2e225abe02fe31fd8f3a5c/f866d/images/hero/3/illustration.png" 
                alt="Hero illustration" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;