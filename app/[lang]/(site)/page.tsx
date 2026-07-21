import { notFound } from "next/navigation";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import FibreOptique from "@/components/site/FibreOptique";
import Realisations from "@/components/site/Realisations";
import DevSection from "@/components/site/DevSection";
import Methode from "@/components/site/Methode";
import Confiance from "@/components/site/Confiance";
import Contact from "@/components/site/Contact";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <>
      <Hero dict={dict.hero} />
      <Services dict={dict.services} />
      <FibreOptique dict={dict.fibre} />
      <Realisations dict={dict.realisations} />
      <DevSection dict={dict.dev} />
      <Methode dict={dict.methode} />
      <Confiance dict={dict.confiance} />
      <Contact dict={dict.contact} form={dict.form} lang={lang} />
    </>
  );
}
