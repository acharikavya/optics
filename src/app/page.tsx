import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import FeaturesBar from "@/components/FeaturesBar";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="bg-gray-50">
      <Navbar />
      <HeroBanner />
      <FeaturesBar />
      <StatsBar />
      <Testimonials />
      <WhyChooseUs />
    </main>
  );
}