import { Globe, Instagram, Linkedin } from "lucide-react";

export default function BlogContent({ content, inlineImage }) {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="prose prose-lg max-w-none">
              {/* First paragraph */}
              <p className="text-gray-700 leading-relaxed mb-8">{content[0]}</p>

              {/* Inline Image */}
              {inlineImage && (
                <div className="my-8">
                  <img
                    src={inlineImage || "/placeholder.svg"}
                    alt="Article Image"
                    className="w-full max-w-md h-64 object-cover rounded-lg"
                  />
                </div>
              )}

              {/* Remaining content */}
              {content.slice(1).map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white border-2 border-[#f4c430] rounded-lg p-6">
                <h3 className="font-bold text-black text-lg mb-4 text-center">
                  SHARE
                </h3>
                <div className="flex justify-center gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-pink-600 hover:bg-pink-700 text-white rounded flex items-center justify-center transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-900 text-white rounded flex items-center justify-center transition-colors"
                  >
                    <Globe className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
