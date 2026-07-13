type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
};

export default function SectionHeading({
  index,
  label,
  title,
  description,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p
        className={`mb-3 font-mono text-[11px] font-bold tracking-[0.15em] uppercase ${
          dark ? "text-accent" : "text-accent-dark"
        }`}
      >
        {index} / {label}
      </p>
      <h2
        className={`max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl ${dark ? "text-white/70" : "text-ink-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
