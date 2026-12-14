import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import AboutUs from "@/components/AboutUs";
import VisionMission from "@/components/VisionMission";
import History from "@/components/History";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us | Classic Furnishing, Thrissur",
  description:
    "Learn about Classic Furnishing – our story, our history and the team behind curtains, blinds, flooring and customised furnishing in Thrissur.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <AboutUs />
      <VisionMission />
      <History />
      <Team />
      <Footer />
    </main>
  );
}
