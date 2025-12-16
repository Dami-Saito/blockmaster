export default function HomeTypes() {
    return (
      <section className="py-10 sm:py-16 lg:py-24 bg-gray-100">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
            {/* Image – left as-is */}
            <div>
              <img
                className="w-full max-w-md mx-auto rounded-2xl transform -rotate-3 origin-bottom-right "
                src="https://media.istockphoto.com/id/1949936351/photo/new-home-under-construction.jpg?s=612x612&w=0&k=20&c=uqbqs7KIzbr4RXwUBbnVSRXvAC2gVKuzYnd8ZV48kO0="
                alt=""
              />
            </div>
  
            {/* Text Content */}
            <div className="text-center lg:text-left text-slate-900">
              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Sample home types
              </h2>
  
              <ol className="flex flex-wrap mt-4 gap-y-3 text-lg text-slate-700">
                <li className="w-1/2 pl-0">
                  ✓ 3-Bedroom Bungalows
                </li>
                <li className="w-1/2 pl-4">✓ 4-Bedroom Family Homes</li>
                <li className="w-1/2 pl-0">
                  ✓ Modern Duplexes
                </li>
                <li className="w-1/2 pl-4">✓ Semi‑Detached Units</li>
                <li className="w-1/2 pl-4">✓ Custom luxury designs</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    );
  }
  