import Navbar from "@/components/Navbar";
import Industries from "@/components/Industries";
import Footer from "@/components/Footer";

export default function IndustriesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Industries />
      </main>
      <Footer />
    </div>
  );
}
