import { Button } from "./ui/button";

export function DesignServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="text-sm font-semibold text-gray-600 tracking-wider uppercase">
              Website Design Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif text-slate-700 leading-tight">
              Web Designers You Can Trust.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our expert web designers work their magic on your website, while
              you're busy working your magic on growing your business.
            </p>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-base font-medium">
              View Website Design Services
            </Button>
          </div>

          <div className="relative">
            <img
              src="/images/template-gallery.png"
              alt="Website template gallery interface showing various design options"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
