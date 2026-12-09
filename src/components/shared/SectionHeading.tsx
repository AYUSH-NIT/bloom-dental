interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center max-w-2xl" : "text-left max-w-2xl";

  return (
    <div className={alignment}>
      <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
