import Link from "next/link";

const footerSections = [
  {
    title: "Job seekers",
    links: [
      { label: "Browse jobs", href: "/#jobs" },
      { label: "Categories", href: "/#categories" },
      { label: "Create account", href: "/register" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Remote playbook", href: "/#resources" },
      { label: "Guides", href: "/#articles" },
      { label: "Support", href: "mailto:hello@vajobs.com" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Partner with us", href: "mailto:partners@vajobs.com" },
      { label: "Press", href: "#" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[320px_1fr]">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">VA Portal</h2>
            <p className="text-sm leading-6 text-slate-500">
              Remote-first opportunities for proven virtual assistants. Discover curated roles, showcase your proof of work, and get hired fast.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <a href="mailto:hello@vajobs.com" className="transition hover:text-slate-900">
                hello@vajobs.com
              </a>
              <span className="hidden h-4 w-px bg-slate-200 sm:inline" aria-hidden="true" />
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-900"
              >
                LinkedIn
              </a>
              <span className="hidden h-4 w-px bg-slate-200 sm:inline" aria-hidden="true" />
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-900"
              >
                X
              </a>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                  {section.title}
                </p>
                <ul className="space-y-2.5 text-sm text-slate-500">
                  {section.links.map((link) => {
                    const isInternal = link.href.startsWith("/");

                    if (isInternal) {
                      return (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="transition hover:text-slate-900"
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="transition hover:text-slate-900"
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-slate-400">
          © {new Date().getFullYear()} VA Portal. Built for remote operators worldwide.
        </p>
      </div>
    </footer>
  );
}
