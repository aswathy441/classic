import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Projects from "@/components/Projects";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import BeforeAfter from "@/components/BeforeAfter";
import Articles from "@/components/Articles";
import Footer from "@/components/Footer";
import BrandsCarousel from "@/components/BrandsCarousel";
import ProjectVideos from "@/components/ProjectVideos";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <BrandsCarousel />
      <Services />
      <CTA />
      <Projects />
      <WhyChoose />
      <FloatingContact />
      <ProjectVideos />
      <Testimonials />
      <BeforeAfter />
      <Articles />
      <Footer />
    </main>
  );
}
