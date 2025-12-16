const testimonials = [
  {
    quote:
      "Petra made building my home so simple. The AI design was accurate and beautiful.",
    name: "Leslie Tofunmi",
    role: "Akure, Ondo",
    avatar:
      "https://landingfoliocom.imgix.net/store/collection/saasui/images/testimonial/4/woman.png",
  },
  {
    quote:
      "As a UK resident, I finally built a home in Nigeria without stress.",
    name: "tolu Jones",
    role: "Exeter, Scotland",
    avatar:
      "https://landingfoliocom.imgix.net/store/collection/saasui/images/testimonial/4/man.png",
  },
];

const Stars = () => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className="w-5 h-5 text-[#241191]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-12 bg-gray-50 sm:py-16 lg:py-20">
      <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="text-lg font-medium text-gray-600">
            2,157 people have shared their experience
          </p>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl xl:text-5xl">
            What our happy clients say
          </h2>

          <div className="relative mt-16">
            {/* Glow background */}
            <div className="absolute -inset-x-2 inset-y-10 blur-3xl opacity-30">
              <div
                className="w-full h-full max-w-5xl mx-auto rounded-3xl"
                style={{
                  background:
                    "linear-gradient(90deg, #44ff9a, #44b0ff, #8b44ff, #ff6644, #ebff70)",
                }}
              />
            </div>

            {/* Cards */}
            <div className="relative grid gap-6 md:grid-cols-2 lg:gap-10">
              {testimonials.map((t, index) => (
                <div
                  key={index}
                  className="sm:flex sm:flex-col overflow-hidden bg-white shadow-xl rounded-xl">
                  <div className="sm:flex sm:flex-row justify-between flex-1 p-6 lg:p-8 gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-50 h-50 rounded-2xl object-cover"
                    />

                    <div className="flex items-center flex-col justify-center mt-8">
                      <div>
                        <Stars />
                        <p className="mt-6 text-lg leading-relaxed text-gray-900 text-justify px-2 font-medium pb-2">
                          “{t.quote}”
                        </p>
                        <div className="flex items-center gap-2 pl-2">
                        <p className="font-bold text-gray-900">{t.name},</p>
                        <p className="text-sm text-gray-600">{t.role}</p>
                        </div>
                        
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a
                href="#"
                className="inline-block border-b-2 border-gray-900 pb-1 font-bold text-gray-900 transition hover:text-gray-600 hover:border-gray-600">
                Check all reviews →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
