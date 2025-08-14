import EbookSeriesCard from "./EbookSeriesCard";

export default function EbookSeriesBooks() {
  const books = [
    {
      id: 1,
      title:
        "THE HUMAN ALGORITHM: NAVIGATING THE ORGANIZATIONAL SHOCKWAVES OF AI",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      coverImage: "/images/ebook.svg",
    },
    {
      id: 2,
      title:
        "THE HUMAN ALGORITHM: NAVIGATING THE ORGANIZATIONAL SHOCKWAVES OF AI",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      coverImage: "/images/ebook.svg",
    },
    {
      id: 3,
      title:
        "THE HUMAN ALGORITHM: NAVIGATING THE ORGANIZATIONAL SHOCKWAVES OF AI",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      coverImage: "/images/ebook.svg",
    },
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl lg:text-4xl font-bold text-black mb-8 tracking-wide">
          BOOKS IN THE SERIES
        </h2>

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <EbookSeriesCard
              key={book.id}
              title={book.title}
              subtitle={book.subtitle}
              coverImage={book.coverImage}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
