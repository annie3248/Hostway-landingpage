import EbookSeriesBooks from "@/components/EbookSeriesBooks";
import EbookSeriesHero from "@/components/EbookSeriesHero";

export default function EbookSeries() {
  return (
    <div className="min-h-screen bg-white">
      <EbookSeriesHero />
      <EbookSeriesBooks />
    </div>
  );
}
