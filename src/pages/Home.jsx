import BlogSection from "@/components/BlogSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import NewsletterSection from "@/components/NewsletterSection";
import OverviewSection from "@/components/OverviewSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <OverviewSection />
      <GallerySection />
      <StatsSection />
      <TeamSection />
      <TestimonialsSection />
      <ServicesSection />
      <BlogSection />
      <NewsletterSection />
      <ProductsSection />
    </div>
  );
};

export default Home;
