export default function Design() {
    return (
      <section className="py-10 sm:py-16 lg:py-24 bg-gray-100">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
            
  
            {/* Text Content */}
            <div className="text-center lg:text-left text-slate-900">
              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Interior Design Powered by AI
Upload any photo and AI helps recreate:
              </h2>
  
              <ol className="flex flex-wrap mt-4 gap-y-3 text-lg text-slate-700">
                <li className="w-1/2 pl-0">
                  ✓ Tile and paint color scheme
                </li>
                <li className="w-1/2 pl-4">✓ Kitchen layouts</li>
                <li className="w-1/2 pl-0">
                  ✓ Lighting and ceiling designs
                </li>
                <li className="w-1/2 pl-4">✓ Wardrobe and interior finishing</li>
              </ol>
            </div>

            {/* Image – left as-is */}
            <div>
              <img
                className="w-full max-w-md mx-auto rounded-2xl transform rotate-3 origin-bottom-right "
                src="https://media.istockphoto.com/id/2184568075/photo/property-or-real-estate-concepts-with-owner-developer-using-innovation-technology-management.jpg?s=612x612&w=0&k=20&c=OqW8MNeL_nvdqVtJ9yIIgAhTFCKneXrJDEJoo1Wt2LU="
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    );
  }
  