import { Button } from "@/components/ui/button";

export default function CourseHero({ title, description, backgroundImage }) {
  return (
    <div
      className="relative h-96 bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 text-center text-white max-w-4xl px-4">
        <h1 className="text-4xl lg:text-6xl font-bold mb-6 tracking-wide">
          {title}
        </h1>
        <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black font-bold px-8 py-3 rounded-md text-lg">
          BOOK A DISCOVERY CALL
        </Button>
      </div>
    </div>
  );
}
