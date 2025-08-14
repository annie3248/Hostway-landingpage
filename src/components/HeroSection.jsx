import { Play, Calendar, Linkedin, Instagram } from "lucide-react";
import { Button } from "./ui/button";

export default function HeroSection() {
  const navigationItems = [
    { label: "OVERVIEW", position: "top-left" },
    { label: "SPEAKING", position: "top-right" },
    { label: "INFLUENCERS", position: "middle-left" },
    { label: "INSIGHTS", position: "middle-right" },
    { label: "SERVICES", position: "bottom-left" },
    { label: "CONNECT", position: "bottom-right" },
  ];

  const focusItems = [
    { text: "IN FOCUS: CHINA", color: "text-yellow-500" },
    { text: "IN FOCUS: AI TECHNOLOGY ADVANCEMENTS", color: "text-red-500" },
    {
      text: "IN FOCUS: GLOBAL LEADERSHIP STYLES & CHALLENGES",
      color: "text-green-500",
    },
  ];

  const getPositionClasses = (position) => {
    switch (position) {
      case "top-left":
        return "top-8 left-8";
      case "top-right":
        return "top-8 right-8";
      case "middle-left":
        return "top-1/2 left-8 -translate-y-1/2";
      case "middle-right":
        return "top-1/2 right-8 -translate-y-1/2";
      case "bottom-left":
        return "bottom-32 left-8";
      case "bottom-right":
        return "bottom-32 right-8";
      default:
        return "";
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.png"
          alt="Modern office with city skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Navigation Shield Icons */}
      {navigationItems.map((item, index) => (
        <div
          key={index}
          className={`absolute z-20 ${getPositionClasses(
            item.position
          )} group cursor-pointer`}
        >
          <div className="flex flex-col items-center space-y-2">
            {/* Shield Icon */}
            <div className="w-16 h-16 rounded-lg flex items-center justify-center">
              <img src="/images/logo.svg" alt="Logo" className="text-white" />
            </div>
            {/* Label */}
            <span className="text-white text-sm font-bold px-3 py-1 rounded-full">
              {item.label}
            </span>
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <div className="max-w-5xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            POSITIVELY <span className="text-[#f4c430]">RE-DEFINING</span> 21ST
            <br />
            CENTURY BUSINESS
          </h1>

          {/* Subtext */}
          <div className="text-lg md:text-xl lg:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
            <span className="text-[#f4c430] font-semibold">
              The CEO Influencers
            </span>{" "}
            <span className="text-white">
              is a next-generation executive coaching firm that empowers leaders
              from start-ups to multinational corporations to succeed in the
              21st-century business landscape.
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 group">
              <Play className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              VIEW INTRODUCTION VIDEO
            </Button>
            <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 group">
              <Calendar className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              SCHEDULE A DISCOVERY CALL
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Ticker and Social Media */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        {/* Focus Ticker */}
        <div className="bg-white py-3 overflow-hidden">
          <div className="flex animate-scroll whitespace-nowrap">
            {[...Array(3)].map((_, repeatIndex) => (
              <div
                key={repeatIndex}
                className="flex items-center space-x-8 mr-8"
              >
                {focusItems.map((item, index) => (
                  <span
                    key={index}
                    className={`${item.color} font-bold text-lg tracking-wide`}
                  >
                    {item.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Bar */}
        <div className="bg-[#1a2332] py-4">
          <div className="container-custom">
            <div className="flex justify-center space-x-8">
              <a
                href="#"
                className="w-12 h-12 bg-[#0077b5] rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <Linkedin className="h-6 w-6 text-white" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-black rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <svg
                  className="h-6 w-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <Instagram className="h-6 w-6 text-white" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-black rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <svg
                  className="h-6 w-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.05z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-[#bd081c] rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <svg
                  className="h-6 w-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.372 0 12s5.374 12 12 12 12-5.372 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.433-2.188 4.725-1.292 1.292-2.867 2.019-4.725 2.188-.344.031-.693.047-1.043.047-.35 0-.699-.016-1.043-.047-1.858-.169-3.433-.896-4.725-2.188C2.552 11.593 1.825 10.018 1.656 8.16 1.625 7.816 1.609 7.467 1.609 7.117c0-.35.016-.699.047-1.043.169-1.858.896-3.433 2.188-4.725C5.136.057 6.711-.67 8.569-.839 8.913-.87 9.262-.886 9.612-.886c.35 0 .699.016 1.043.047 1.858.169 3.433.896 4.725 2.188 1.292 1.292 2.019 2.867 2.188 4.725.031.344.047.693.047 1.043 0 .35-.016.699-.047 1.043z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
