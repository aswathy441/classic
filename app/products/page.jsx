import Navbar from "@/components/Navbar";
import ProductsHero from "@/components/ProductsHero";
import ProductsMarquee from "@/components/ProductsMarquee";
import ProductsGrid from "@/components/ProductsGrid";
import ProductsCTA from "@/components/ProductsCTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Products | Classic Furnishing, Thrissur",
  description:
    "Curtains, window blinds, wallpapers, carpets, bedsheets, floormats, comforters and blankets, table decor and towels from Classic Furnishing, Thrissur.",
};

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <ProductsHero />
      <ProductsMarquee />
      <ProductsGrid />
      <ProductsCTA />
      <Footer />
    </main>
  );
}
