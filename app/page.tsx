import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import UIShowcase from "../components/UIShowcase";
import Manifesto from "../components/Manifesto";
import Protocol from "../components/Protocol";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <UIShowcase />
      <Manifesto />
      <Protocol />
      <Pricing />
      <Footer />
    </main>
  );
}
