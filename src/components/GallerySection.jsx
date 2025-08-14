import { ArrowRight } from "lucide-react";

export default function GallerySection() {
  const features = [
    {
      title: "HOLISTIC LEADERSHIP DEVELOPMENT",
      description: "360° personalized emotional intelligence training",
    },
    {
      title: "LONG-TERM PROFITABILITY",
      description: "Sustainable growth through ethical leadership",
    },
    {
      title: "GLOBAL EXPERTISE, LOCAL IMPACT",
      description: "International insights tailored to you",
    },
    {
      title: "EMPATHY AT THE CORE",
      description: "Empathy-driven collaborative and inclusive leadership",
    },
    {
      title: "BUILDING STRATEGIC PARTNERSHIPS/ ALLIANCES",
      description: "Targeted alliances driving long-term results",
    },
    {
      title: "MAXIMIZING AI TECHNOLOGY",
      description: "AI-driven insights fueling competitive advantage",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#FCFCF8]">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <span className="text-gray-600 font-medium tracking-wide">
              WHY US
            </span>
            <ArrowRight className="ml-3 h-5 w-5 text-gray-600" />
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-black mb-6 tracking-wide">
            SALIENT FEATURES
          </h2>

          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-4xl">
            At The CEO Influencers, we empower people with 360° global
            leadership training for lasting success.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border-2 border-[#f4c430] p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Shield Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img
                    src="/images/logoYellow.svg"
                    alt="Logo"
                    className="text-white"
                  />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-black mb-4 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
