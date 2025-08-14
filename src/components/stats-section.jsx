export function StatsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-serif text-slate-700 mb-16">
          Who's Counting, Anyway?
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Current Customers */}
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-orange-500">
              500,000
            </div>
            <div className="text-gray-600 font-medium">Current Customers</div>
          </div>

          {/* Years In Business */}
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-slate-700">
              23
            </div>
            <div className="text-gray-600 font-medium">Years In Business</div>
          </div>

          {/* Websites Hosted */}
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-orange-500">
              200,000
            </div>
            <div className="text-gray-600 font-medium">Websites Hosted</div>
          </div>

          {/* Countries Served */}
          <div className="space-y-2">
            <div className="text-4xl lg:text-5xl font-bold text-slate-700">
              91
            </div>
            <div className="text-gray-600 font-medium">Countries Served</div>
          </div>
        </div>
      </div>
    </section>
  );
}
