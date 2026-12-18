import Navbar from "@/components/Navbar";
import LegalPage from "@/components/LegalPage";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import { privacy, terms } from "@/lib/legal-data";

export const metadata = {
  title: "Privacy Policy | Classic Furnishing",
  description:
    "How Classic Furnishing collects, uses and protects your personal information.",
};

export default function Page() {
  return (
    <main>
      <Navbar />
      <LegalPage page={privacy} other={terms} />
      <FloatingContact />
      <Footer />
    </main>
  );
}
