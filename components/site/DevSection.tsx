import SectionHeading from "./SectionHeading";
import DevShowcase from "./DevShowcase";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function DevSection({ dict }: { dict: Dictionary["dev"] }) {
  return (
    <section id="developpement" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-12 md:py-28">
        <SectionHeading
          index={dict.index}
          label={dict.label}
          title={dict.title}
          description={dict.description}
        />

        <DevShowcase dict={dict} />
      </div>
    </section>
  );
}
