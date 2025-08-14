import { Button } from "@/components/ui/button";

export default function EbookSeriesHero() {
  return (
    <div className="relative h-[400px] bg-cover bg-center flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/hero2.svg')`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-5xl lg:text-6xl font-bold mb-8 tracking-wide">
          <span className="text-[#f4c430]">12-BUILDING</span>{" "}
          <span className="text-white">BETTER</span>
          <br />
          <span className="text-white">LEADERS</span>
        </h1>

        <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black font-bold px-10 py-3 rounded-md text-lg">
          BUY BUNDLE
        </Button>
      </div>
    </div>
  );
}
