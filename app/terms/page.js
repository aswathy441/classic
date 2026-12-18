import Navbar from "@/components/Navbar";
import LegalPage from "@/components/LegalPage";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import { terms, privacy } from "@/lib/legal-data";

export const metadata = {
  title: "Terms & Conditions | Classic Furnishing",
  description:
    "Terms for using the Classic Furnishing website and for ordering curtains, blinds, flooring and furnishing services in Thrissur.",
};

export default function Page() {
  return (
    <main>
      <Navbar />
      <LegalPage page={terms} other={privacy} />
      <FloatingContact />
      <Footer />
    </main>
  );
}
