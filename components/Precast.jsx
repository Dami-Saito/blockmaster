export default function Precast() {
  return (
    <section className="py-10 sm:py-16 lg:py-24 bg-gray-100">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
          {/* Image – left as-is */}
          <div>
            <img
              className="w-full max-w-md mx-auto rounded-2xl transform -rotate-3 origin-bottom-right "
              src="https://blockmaster.ng/wp-content/uploads/2024/10/fe7813fe-eb28-428e-94b7-9aae4d55f444-min-768x513.png"
              alt=""
            />
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left text-slate-900">
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Petra combines AI-generated home design with high-quality precast
              construction.
            </h2>

            {/* Trust / Intro line */}
            <span className="inline-block text-sm font-semibold tracking-wide uppercase text-blue-500 mt-6">
              Benefits include:
            </span>

            <ol className="flex flex-wrap mt-4 gap-y-3 text-lg text-slate-700">
              <li className="w-1/2 pl-0">
                ✓ Accurate precast panel & slab calculations
              </li>
              <li className="w-1/2 pl-4">✓ Instant concept designs</li>
              <li className="w-1/2 pl-0">
                ✓ Reduced waste and construction delays
              </li>
              <li className="w-1/2 pl-4">✓ Realistic 3D walkthroughs</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
