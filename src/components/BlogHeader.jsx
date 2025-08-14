import { Calendar, Clock } from "lucide-react";

export default function BlogHeader({
  title,
  publishedDate,
  readTime,
  featuredImage,
}) {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Left - Title and Meta */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight tracking-wide">
              {title}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{publishedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{readTime}</span>
              </div>
            </div>
          </div>

          {/* Right - Featured Image */}
          <div className="lg:col-span-1">
            <div className="border-4 border-[#f4c430] rounded-lg overflow-hidden">
              <img
                src={featuredImage || "/placeholder.svg"}
                alt="Featured Image"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
