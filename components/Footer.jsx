import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-12 gap-y-16 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2 lg:pr-8">
            {/* Logo (replace later if needed) */}
            <div className="text-2xl font-bold text-slate-900">
              Blockmaster
            </div>

            <p className="mt-6 text-base leading-relaxed text-gray-600">
              Blockmaster combines AI-driven planning with precision precast
              construction to help families build strong, modern homes faster
              and smarter — from anywhere in the world.
            </p>

            {/* Social Icons */}
            <ul className="flex items-center space-x-3 mt-8">
              {["twitter", "facebook", "instagram", "github"].map((_, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white hover:bg-blue-700 transition"
                  >
                    <span className="sr-only">Social</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Company
            </p>
            <ul className="mt-6 space-y-4">
              {["About", "How It Works", "Projects", "Careers"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-base text-slate-900 hover:text-blue-700 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Help
            </p>
            <ul className="mt-6 space-y-4">
              {[
                "Customer Support",
                "Build Process",
                "Terms & Conditions",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-base text-slate-900 hover:text-blue-700 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-2 lg:pl-8">
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Subscribe to newsletter
            </p>

            <form className="mt-6">
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-slate-900 placeholder-gray-500 focus:border-blue-700 focus:outline-none"
              />

              <button
                type="submit"
                className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="my-10 border-gray-200" />

        <p className="text-sm text-center text-gray-600">
          © {new Date().getFullYear()} Blockmaster. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
