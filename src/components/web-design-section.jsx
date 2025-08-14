import { Button } from "./ui/button";

export function WebDesignSection() {
  return (
    <section className="py-20 bg-gray-50">
      {/* Top centered content */}
      <div className="container mx-auto px-4 text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-700 mb-6 max-w-4xl mx-auto">
          Web Design Without the Gimmicks.
        </h2>
        <p className="text-xl text-gray-600 mb-4 max-w-2xl mx-auto">
          Create the website you've always dreamed of.
        </p>
        <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
          Hostway's web design services empower you to effortlessly build the
          beautiful, modern website you deserve without the stress.
        </p>
        <Button
          variant="outline"
          className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 bg-transparent"
        >
          Explore Our Web Design Services
        </Button>
      </div>

      {/* Bottom two-column section */}
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-300 to-orange-400 rounded-2xl p-8 shadow-lg">
              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/website-mockup.png"
                  alt="Website mockup showing Delicious To Go restaurant website"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <div className="text-sm font-semibold text-orange-500 tracking-wider uppercase">
              Website Builder
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-700">
              Create Your Dream Website Today.
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Make your mark. Build your own professional website, ecommerce
              store, or captivating portfolio.
            </p>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
              View Website Builder
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
