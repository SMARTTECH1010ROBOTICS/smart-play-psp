import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import GameLibrary from "@/components/game-library";
import EmulatorInterface from "@/components/emulator-interface";
import FeaturesSection from "@/components/features-section";
import CloudSavesSection from "@/components/cloud-saves-section";
import SettingsSection from "@/components/settings-section";
import StatisticsSection from "@/components/statistics-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen text-gray-300 overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <GameLibrary />
      <EmulatorInterface />
      <FeaturesSection />
      <CloudSavesSection />
      <SettingsSection />
      <StatisticsSection />
      <Footer />
    </div>
  );
}
