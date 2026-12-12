import Navbar from "@/components/Navbar";
import ContactHero from "@/components/ContactHero";
import ContactSection from "@/components/ContactSection";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us | Classic Furnishing, Thrissur",
  description:
    "Get in touch with Classic Furnishing in Thrissur for curtains, blinds, flooring and interior furnishing. Call, WhatsApp or send an enquiry.",
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <ContactHero />
      <ContactSection />
      <ContactMap />
      <Footer />
    </main>
  );
}
