import SectionHeading from "./SectionHeading";
import ServicesCarousel from "./ServicesCarousel";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function Services({ dict }: { dict: Dictionary["services"] }) {
  return (
    <section id="services" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <ServicesCarousel items={dict.items} dict={dict.carousel} />
      </div>
    </section>
  );
}
