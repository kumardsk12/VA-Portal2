import Link from "next/link";

type HeroBannerProps = {
  jobsCount: number;
};

const partnerLogos = ["Perplexity", "RemoteOne", "Atlas Labs", "Northwind", "Notionized"];

export function HeroBanner({ jobsCount }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-white px-6 py-14 shadow-xl ring-1 ring-slate-200 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-50 via-white to-indigo-50" />
      <div className="absolute -right-24 -top-24 -z-10 h-56 w-56 rounded-full bg-indigo-100 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-sky-100 blur-3xl" />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
        <div className="space-y-10">
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
            All things remote work
          </span>
          <div className="space-y-4">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Discover curated remote assistant roles tailored to you.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Browse vetted opportunities from remote-first teams, save your favourite listings, and apply with proof-driven profiles that stand out to founders.
            </p>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur sm:grid-cols-[1fr_1fr_auto]">
            <label className="relative flex items-center">
              <span className="absolute left-3 text-slate-400" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                type="text"
                placeholder="Search by role or company"
                className="w-full rounded-full border border-transparent bg-slate-50 px-10 py-3 text-sm font-medium text-slate-700 shadow-inner outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
              <span className="sr-only">Search by role or company</span>
            </label>
            <label className="relative flex items-center">
              <span className="absolute left-3 text-slate-400" aria-hidden="true">
                <LocationIcon />
              </span>
              <input
                type="text"
                placeholder="Any location"
                className="w-full rounded-full border border-transparent bg-slate-50 px-10 py-3 text-sm font-medium text-slate-700 shadow-inner outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
              <span className="sr-only">Preferred location</span>
            </label>
            <Link
              href="/#jobs"
              className="flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              Find jobs
            </Link>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/#jobs"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Browse open roles
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
            >
              Create account
            </Link>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Trusted by remote-first teams
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {partnerLogos.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 shadow-sm"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Snapshot
          </p>
          <div className="space-y-6">
            {[
              { label: "Live remote roles", value: `${jobsCount}+` },
              { label: "Avg. placement speed", value: "48 hours" },
              { label: "Global talent countries", value: "32" }
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
                <p className="text-sm text-slate-500">{item.label}</p>
                <div className="h-px w-full bg-slate-200" />
              </div>
            ))}
          </div>
          <p className="text-sm leading-6 text-slate-600">
            Create a profile to receive curated matches and interview-ready briefs directly in your inbox.
          </p>
          <Link
            href="/login"
            className="flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Sign in to dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M10.5 3a7.5 7.5 0 0 1 5.966 12.094l4.22 4.22a1 1 0 0 1-1.414 1.414l-4.22-4.22A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M12 2a7 7 0 0 1 7 7c0 4.832-5.365 10.385-6.526 11.546a.67.67 0 0 1-.948 0C10.365 19.385 5 13.832 5 9a7 7 0 0 1 7-7Zm0 2a5 5 0 0 0-5 5c0 3.148 3.355 7.313 5 8.988 1.645-1.675 5-5.84 5-8.988a5 5 0 0 0-5-5Zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    </svg>
  );
}
