import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function BlogSection() {
  const blogPosts = [
    {
      category: "BUSINESS CRITICAL TOPIC",
      categoryColor: "bg-red-600",
      buttonColor: "bg-red-600 hover:bg-red-700",
      title:
        "PRESSURE POINTS: HOW THE RUSSIA-UKRAINE CONFLICT IS RESHAPING GLOBAL BUSINESS RESILIENCE",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      image: "/images/blog1.svg",
    },
    {
      category: "BUSINESS HOT TOPIC",
      categoryColor: "bg-yellow-500",
      buttonColor: "bg-yellow-500 hover:bg-yellow-600",
      title:
        "COLLABORATION OR COMPETITION? HOW ALIGNED VALUES DEFINE THE FUTURE OF STRATEGIC ALLIANCES",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      image: "/images/blog2.svg",
    },
    {
      category: "BUSINESS NEED TO KNOW TOPIC",
      categoryColor: "bg-green-600",
      buttonColor: "bg-green-600 hover:bg-green-700",
      title:
        "PRESSURE POINTS: HOW THE RUSSIA-UKRAINE CONFLICT IS RESHAPING GLOBAL BUSINESS RESILIENCE",
      subtitle:
        "AI, Automation & the Future of Work: Strategic Imperatives in the Age of Intelligent Technology",
      image: "/images/blog.svg",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <span className="text-gray-600 font-medium tracking-wide">
              WHAT WE PROVIDE
            </span>
            <ArrowRight className="ml-3 h-5 w-5 text-gray-600" />
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-black mb-6 tracking-wide">
            OUR BLOGS
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-4xl">
            Explore our curated blogs packed with case studies, expert insights,
            and actionable frameworks to elevate executive performance and
            organizational effectiveness.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
            >
              {/* Category Tag */}
              <div
                className={`${post.categoryColor} text-white text-xs font-bold px-4 py-2 text-center`}
              >
                {post.category}
              </div>

              {/* Blog Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6 pb-0 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-black mb-4 leading-tight tracking-wide line-clamp-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                  {post.subtitle}
                </p>
                {/* Read More Button */}
              </div>
              <Button
                className={`w-full ${post.buttonColor} text-white font-bold py-3 px-6 rounded-none transition-all duration-300 m-0`}
              >
                READ FULL BLOG
              </Button>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <Button className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 inline-flex items-center gap-2">
            VIEW MORE
            <ChevronDown className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
