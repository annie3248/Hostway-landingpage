import { ServiceGrid } from "./service-grid";

export function HeroSection() {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <h1 className="text-5xl lg:text-6xl font-serif font-normal text-slate-700 leading-tight">
              One-Stop Shop For Small Businesses.
            </h1>

            <ServiceGrid />
          </div>

          <div className="relative flex justify-center">
            <img
              src="/images/hero-image.png"
              alt="Professional woman working at desk with floating UI elements"
              width={700}
              height={600}
              className="w-full max-w-2xl h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
