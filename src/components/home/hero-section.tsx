import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
            Document verification platform
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {SITE_NAME}{" "}
            <span className="text-slate-500">{SITE_TAGLINE}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {SITE_DESCRIPTION}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <span className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white opacity-60">
              Scan to verify — coming soon
            </span>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              Learn how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
