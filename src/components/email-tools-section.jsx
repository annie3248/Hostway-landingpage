export function EmailToolsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-700 mb-4">
            Our Email & Collaboration Tools
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get more done with these email and collaboration power-ups.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Exchange */}
          <div className="text-center">
            <div className="mb-8 relative h-64 flex items-center justify-center">
              <img
                src="/images/microsoft-exchange-illustration.png"
                alt="Exchange illustration"
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Exchange
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Work smarter with Microsoft business-class email and calendaring.
            </p>
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
              Explore Exchange
            </button>
          </div>

          {/* Microsoft 365 */}
          <div className="text-center">
            <div className="mb-8 relative h-64 flex items-center justify-center">
              <img
                src="/images/microsoft-office-worker.png"
                alt="Microsoft 365 illustration"
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Microsoft 365
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Empower your team with Microsoft's world-renowned apps and
              services.
            </p>
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
              Explore Microsoft 365
            </button>
          </div>

          {/* Business Email */}
          <div className="text-center">
            <div className="mb-8 relative h-64 flex items-center justify-center">
              <img
                src="/images/secure-business-email.png"
                alt="Business Email illustration"
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Business Email
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Secure email with the tools your team needs to communicate
              effectively.
            </p>
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
              Explore Business Email
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
