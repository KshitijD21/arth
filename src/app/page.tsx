import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import ClientsGrid from "@/components/ClientsGrid";
import AboutUs from "@/components/AboutUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <WhyChooseUs />
        <Services />
        <Industries />
        <ClientsGrid />
        <Testimonials />
        <AboutUs />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
