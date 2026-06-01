import HeroSection from "./components/HeroSection";
import PetsSection from "./components/PetsSection";
import GallerySection from "./components/GallerySection";
import StatsSection from "./components/StatsSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PetsSection />
      <GallerySection />
      <StatsSection />
      <Footer />
    </main>
  );
}
