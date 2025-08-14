export function EducationSection() {
  const articles = [
    {
      title: "Is Your Website Saying The Right Thing?",
      image: "/images/person-writing.png",
    },
    {
      title: "Improving Your SEO: A Guide For Beginners",
      image: "/images/hands-typing-search.png",
    },
    {
      title: "Common Website Design Mistakes",
      image: "/images/website-wireframes-sketch.png",
    },
    {
      title: "July Book Look: Essential Books For Small Business Owners",
      image: "/images/man-reading-green-book.png",
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-700 mb-4">
            Education, Insights, and Inspiration.
          </h2>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {articles.map((article, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[4/3]"
            >
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center p-6">
                <h3 className="text-white text-xl md:text-2xl font-semibold text-center leading-tight">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="px-8 py-3 border-2 border-orange-500 text-orange-500 font-medium rounded hover:bg-orange-500 hover:text-white transition-colors duration-200">
            Read More Stories
          </button>
        </div>
      </div>
    </section>
  );
}
