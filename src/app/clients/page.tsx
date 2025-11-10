import Navbar from "@/components/Navbar";
import ClientsGrid from "@/components/ClientsGrid";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function ClientsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <ClientsGrid />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
