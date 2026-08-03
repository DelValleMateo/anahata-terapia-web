import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Therapies from "@/components/Therapies";
import HowIWork from "@/components/HowIWork";
import ForWhom from "@/components/ForWhom";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <HowIWork />
      <Therapies />
      <ForWhom />
      <Contact />
      <Footer />
    </main>
  );
}
