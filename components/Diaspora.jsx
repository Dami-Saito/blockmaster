export default function Diaspora() {
    return (
      <section className="py-10 sm:py-16 lg:py-24 bg-gray-100">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
            
  
            {/* Text Content */}
            <div className="text-center lg:text-left text-slate-900">
              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              For Nigerians in the Diaspora
              </h2>
  
              {/* Trust / Intro line */}
              <span className="inline-block text-sm font-semibold tracking-wide uppercase text-blue-500 mt-6">
                Petra provides:
              </span>
  
              <ol className="flex flex-wrap mt-4 gap-y-3 text-lg text-slate-700">
                <li className="w-1/2 pl-0">
                  ✓ Zoom/WhatsApp consultations
                </li>
                <li className="w-1/2 pl-4">✓ Digital design approvals</li>
                <li className="w-1/2 pl-0">
                  ✓ Weekly photo & video site updates
                </li>
                <li className="w-1/2 pl-4">✓ Secure milestone-based payments</li>
              </ol>
            </div>

            {/* Image – left as-is */}
            <div>
              <img
                className="w-full max-w-md mx-auto rounded-2xl transform rotate-3 origin-bottom-right "
                src="https://media.istockphoto.com/id/170578840/photo/family-in-house-under-construction.jpg?s=612x612&w=0&k=20&c=qBMd7f41ZtyYh8JoDCYM7JEbO4tbrxdZodazNBoN0O0="
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    );
  }
  