"use client";

import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Home,
  Wallet,
  MessageSquare,
  Mic,
} from "lucide-react";

const ContactForm = () => {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Talk to Petra
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Tell us about your dream home. We’ll guide you every step of the
              way.
            </p>
          </div>

          {/* Form */}
          <form className="mt-12 space-y-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone (WhatsApp)
              </label>
              <div className="relative mt-2">
                <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  placeholder="+234..."
                  className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Location
              </label>
              <div className="relative mt-2">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select className="w-full appearance-none rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600">
                  <option>Nigeria</option>
                  <option>Abroad (Diaspora)</option>
                </select>
              </div>
            </div>

            {/* Home Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Home Type
              </label>
              <div className="relative mt-2">
                <Home className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <select className="w-full appearance-none rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600">
                  <option>Bungalow</option>
                  <option>Duplex</option>
                  <option>Terrace</option>
                  <option>Custom Design</option>
                </select>
              </div>
            </div>

            {/* Budget (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Budget (Optional)
              </label>
              <div className="relative mt-2">
                <Wallet className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="₦10m – ₦30m"
                  className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <div className="relative mt-2">
                <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-gray-400" />
                <textarea
                  rows={4}
                  placeholder="Tell us more about what you want to build..."
                  className="w-full rounded-md border border-gray-300 py-3 pl-10 pr-4 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Voice Note Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Voice Note (Optional)
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-md border border-dashed border-gray-300 p-4">
                <Mic className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-500">
                  Upload a short voice note (coming soon)
                </span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-6 w-full rounded-md bg-blue-700 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-800"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
