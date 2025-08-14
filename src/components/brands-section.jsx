export function BrandsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-serif text-slate-700 mb-12">
            Brands That Trust Hostway.
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {/* Nutrisystem */}
            <div className="flex items-center justify-center h-20 w-48">
              <img
                src="/images/generic-diet-system-logo.png"
                alt="Nutrisystem"
                className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>

            {/* NIH National Cancer Institute */}
            <div className="flex items-center justify-center h-20 w-48">
              <img
                src="/images/nih-national-cancer-institute-logo.png"
                alt="NIH National Cancer Institute"
                className="h-14 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Blackburn */}
            <div className="flex items-center justify-center h-20 w-48">
              <img
                src="/images/blackburn-logo.png"
                alt="Blackburn"
                className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>

            {/* PIXELS */}
            <div className="flex items-center justify-center h-20 w-48">
              <img
                src="/images/pixels-agency-logo.png"
                alt="PIXELS"
                className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
