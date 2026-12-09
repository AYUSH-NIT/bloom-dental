import Link from "next/link";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  currentPage: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  currentPage,
}: PageBannerProps) {
  return (
    <section className="border-b border-line/80 bg-gradient-to-b from-ivory to-sand/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-ink-subtle">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-sage">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-sage-dark">{currentPage}</li>
          </ol>
        </nav>

        <div className="mt-4 max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
            {eyebrow}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
