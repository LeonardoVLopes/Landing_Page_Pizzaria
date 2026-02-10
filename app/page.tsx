import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import RodizioInfo from "@/components/RodizioInfo";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Header />
      <Hero />
      <MenuSection />
      <RodizioInfo />
      <Testimonials />
      <Footer />
    </main>
  );
}
