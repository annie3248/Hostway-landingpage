import { NotificationBar } from "@/components/notification-bar";
import { Header } from "@/components/header";
import { UtilityBar } from "@/components/utility-bar";
import { HeroSection } from "@/components/hero-section";
import { WebDesignSection } from "@/components/web-design-section";
import { DesignServicesSection } from "@/components/design-services-section";
import { StatsSection } from "@/components/stats-section";
import { BrandsSection } from "@/components/brands-section";
import { EmailToolsSection } from "@/components/email-tools-section";
import { EducationSection } from "@/components/education-section";
import { ChatWidget } from "@/components/chat-widget";
import { NewsletterSection } from "./components/newsletter-section";
import { Footer } from "./components/common/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <NotificationBar />
      <UtilityBar />
      <Header />
      <HeroSection />
      <WebDesignSection />
      <DesignServicesSection />
      <StatsSection />
      <BrandsSection />
      <EmailToolsSection />
      <EducationSection />
      <NewsletterSection />
      <Footer />
      <ChatWidget />
    </div>
  );
}
export default App;
