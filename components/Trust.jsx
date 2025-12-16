export default function TrustIntro() {
    return (
      <section className="py-10 sm:py-16 lg:py-24 bg-gray-100">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
            
            {/* Image – left as-is */}
            <div>
              <img
                className="w-full max-w-md mx-auto"
                src="https://cdn.rareblocks.xyz/collection/celebration/images/integration/2/services-icons.png"
                alt=""
              />
            </div>
  
            {/* Text Content */}
            <div className="text-center lg:text-left text-slate-900">
              {/* Trust / Intro line */}
              <span className="inline-block text-sm font-semibold tracking-wide uppercase text-brand-blue-medium">
                Trust &amp; Intro
              </span>
  
              <h2 className="mt-4 text-3xl font-bold leading-tight text-brand-text-dark sm:text-4xl lg:text-5xl">
                Registered in Nigeria{" "}
                <span className="text-blue-700">✦</span>{" "}
                Precast Specialists{" "}
                <span className="text-blue-700">✦</span>{" "}
                AI-Assisted Design{" "}
                <span className="text-blue-700">✦</span>{" "}
                Architect &amp; Engineer Approved
              </h2>
  
              {/* Paragraph – intentionally left generic */}
              <p className="mt-6 text-base text-gray-600">
              BlockMaster Ltd. is at the forefront of the precast concrete industry, committed to redefining modern construction. With years of expertise and a deep understanding of innovative concrete technologies, we deliver products that enhance the quality, efficiency, and sustainability of construction projects.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  