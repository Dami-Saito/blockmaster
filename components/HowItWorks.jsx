export default function HowItWorks() {
    return (
      <section className="py-12 bg-white sm:py-16 lg:py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold leading-tight text-brand-text-dark sm:text-4xl xl:text-5xl text-slate-900">
              How It Works – From Idea to Home
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-600 sm:mt-8">
              A clear, guided process designed for speed, precision, and peace of mind.
            </p>
          </div>
  
          {/* Steps */}
          <div className="grid grid-cols-1 mt-10 text-center sm:mt-16 sm:grid-cols-2 sm:gap-x-12 gap-y-12 md:grid-cols-3 md:gap-0 xl:mt-24">
  
            {/* STEP 1 */}
            <div className="md:p-8 lg:p-14">
              <span className="text-sm font-semibold text-blue-700">01</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Share Your Dream
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Voice note, sketch, or written description.
              </p>
            </div>
  
            {/* STEP 2 */}
            <div className="md:p-8 lg:p-14 md:border-l md:border-gray-200">
              <span className="text-sm font-semibold text-blue-700">02</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                AI Creates Your First Design
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Floor plan and 3D model generated instantly.
              </p>
            </div>
  
            {/* STEP 3 */}
            <div className="md:p-8 lg:p-14 md:border-l md:border-gray-200">
              <span className="text-sm font-semibold text-blue-700">03</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Architect Refinement
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Design refined for compliance and aesthetics.
              </p>
            </div>
  
            {/* STEP 4 */}
            <div className="md:p-8 lg:p-14 md:border-t md:border-gray-200">
              <span className="text-sm font-semibold text-blue-700">04</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Engineer Approval
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Structural certification and safety assurance.
              </p>
            </div>
  
            {/* STEP 5 */}
            <div className="md:p-8 lg:p-14 md:border-l md:border-t md:border-gray-200">
              <span className="text-sm font-semibold text-blue-700">05</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                BOQ & Cost Estimate
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Transparent pricing and detailed breakdown.
              </p>
            </div>
  
            {/* STEP 6 */}
            <div className="md:p-8 lg:p-14 md:border-l md:border-t md:border-gray-200">
              <span className="text-sm font-semibold text-blue-700">06</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Construction with Precast
              </h3>
              <p className="mt-5 text-base text-gray-600">
                Faster builds with precision-engineered components.
              </p>
            </div>
  
            {/* STEP 7 – CENTERED */}
            <div className="md:col-span-3 md:p-8 lg:p-14 md:border-t md:border-gray-200 flex flex-col items-center">
              <span className="text-sm font-semibold text-blue-700">07</span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Handover
              </h3>
              <p className="mt-5 max-w-md text-base text-gray-600">
                Move into your new home with confidence.
              </p>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  