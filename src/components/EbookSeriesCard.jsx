import { Button } from "@/components/ui/button";

export default function EbookSeriesCard({ title, subtitle, coverImage }) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 flex flex-col h-full">
      {/* Header Labels */}
      <div className="text-center mb-4">
        <div className="text-red-600 font-medium text-sm mb-1">IN FOCUS</div>
        <div className="text-red-600 font-medium text-sm">
          BUSINESS CRITICAL TOPIC
        </div>
      </div>

      {/* Book Title */}
      <h3 className="font-bold text-black text-sm text-center mb-3 leading-tight">
        {title}
      </h3>

      {/* Subtitle */}
      <p className="text-gray-700 text-xs text-center mb-4 leading-relaxed">
        {subtitle}
      </p>

      {/* Book Cover */}
      <div className="flex-1 flex items-center justify-center mb-4">
        <img
          src={coverImage || "/placeholder.svg"}
          alt="Book Cover"
          className="w-full max-w-[200px] h-48 object-contain rounded"
        />
      </div>

      {/* Purchase Button */}
      <Button className="w-full bg-black hover:bg-gray-800 text-white font-bold py-2 rounded-full text-sm">
        PURCHASE
      </Button>
    </div>
  );
}
