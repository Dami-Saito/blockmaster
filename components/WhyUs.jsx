export default function WhyChoosePetra() {
    return (
      <section
        className="relative py-20 lg:py-28 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-slate-900/90 via-slate-900/75 to-slate-900/40" />
  
        <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Why Families Choose Petra
            </h2>
  
            <p className="mt-6 text-lg text-gray-200">
              A smarter way to build homes in Nigeria — designed for families,
              professionals, and the diaspora.
            </p>
  
            {/* Feature List */}
            <ul className="mt-10 space-y-5">
              <li className="flex items-start">
                <span className="flex items-center justify-center w-6 h-6 mt-1 mr-4 rounded-full bg-blue-700/20">
                  <svg
                    className="w-4 h-4 text-brand-blue-medium"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base text-white">
                  <strong>Fast Build Time</strong> — Weeks, not months.
                </span>
              </li>
  
              <li className="flex items-start">
                <span className="flex items-center justify-center w-6 h-6 mt-1 mr-4 rounded-full bg-blue-700/20">
                  <svg className="w-4 h-4 text-brand-blue-medium" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base text-white">
                  <strong>Affordable & Transparent</strong> — AI-driven costing.
                </span>
              </li>
  
              <li className="flex items-start">
                <span className="flex items-center justify-center w-6 h-6 mt-1 mr-4 rounded-full bg-blue-700/20">
                  <svg className="w-4 h-4 text-brand-blue-medium" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base text-white">
                  <strong>Strong & Durable Structures</strong> — Precast excellence.
                </span>
              </li>
  
              <li className="flex items-start">
                <span className="flex items-center justify-center w-6 h-6 mt-1 mr-4 rounded-full bg-blue-700/20">
                  <svg className="w-4 h-4 text-brand-blue-medium" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base text-white">
                  <strong>Ideal for Diaspora Clients</strong> — Build from anywhere.
                </span>
              </li>
  
              <li className="flex items-start">
                <span className="flex items-center justify-center w-6 h-6 mt-1 mr-4 rounded-full bg-blue-700/20">
                  <svg className="w-4 h-4 text-brand-blue-medium" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-base text-white">
                  <strong>Fully Customizable Designs</strong> — Your taste, your home.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    );
  }
  