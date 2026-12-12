import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServiceDetails from "@/components/ServiceDetails";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Services | Classic Furnishing, Thrissur",
  description:
    "Interior furnishing consultation, curtain design, stitching and installation, and carpet supply and installation in Thrissur.",
};

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <ServicesHero />
      <ServiceDetails />
      <Footer />
    </main>
  );
}
