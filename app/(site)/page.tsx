import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import FibreOptique from "@/components/site/FibreOptique";
import Realisations from "@/components/site/Realisations";
import DevSection from "@/components/site/DevSection";
import Methode from "@/components/site/Methode";
import Confiance from "@/components/site/Confiance";
import Contact from "@/components/site/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FibreOptique />
      <Realisations />
      <DevSection />
      <Methode />
      <Confiance />
      <Contact />
    </>
  );
}
