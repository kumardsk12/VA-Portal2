import Link from "next/link";
import { HeroBanner } from "@/components/HeroBanner";
import { JobCard } from "@/components/JobCard";
import type { Job } from "@/lib/types";
import { mockedJobs } from "@/lib/mockData";

type CategoryPreset = {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  accent: string;
};

const CATEGORY_PRESETS: CategoryPreset[] = [
  {
    id: "executive",
    title: "Executive Support",
    description: "Inbox triage, investor updates, and calendar orchestration for founders.",
    keywords: ["executive", "assistant", "personal", "chief of staff"],
    accent: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(37,99,235,0.05))"
  },
  {
    id: "operations",
    title: "Operations & Projects",
    description: "Keep launch plans and revenue ops humming across time zones.",
    keywords: ["operations", "coordinator", "project", "partner"],
    accent: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(37,99,235,0.05))"
  },
  {
    id: "customer",
    title: "Customer Experience",
    description: "Delight users with proactive support, retention playbooks, and NPS loops.",
    keywords: ["customer", "client", "community", "success"],
    accent: "linear-gradient(135deg, rgba(14,165,233,0.18), rgba(37,99,235,0.05))"
  },
  {
    id: "marketing",
    title: "Marketing & Growth",
    description: "Ship lifecycle campaigns, content calendars, and social storytelling.",
    keywords: ["marketing", "content", "email", "video"],
    accent: "linear-gradient(135deg, rgba(234,179,8,0.18), rgba(37,99,235,0.05))"
  },
  {
    id: "finance",
    title: "Finance & Ops Support",
    description: "Reconcile ledgers, prep weekly dashboards, and keep billing spotless.",
    keywords: ["finance", "bookkeep", "data entry", "account"],
    accent: "linear-gradient(135deg, rgba(16,185,129,0.18), rgba(37,99,235,0.05))"
  },
  {
    id: "product",
    title: "Product & Research",
    description: "Wrangle feedback, groom backlogs, and synthesise market intelligence.",
    keywords: ["product", "research", "analyst", "lifecycle"],
    accent: "linear-gradient(135deg, rgba(244,114,182,0.18), rgba(37,99,235,0.05))"
  }
];

const RESOURCE_CARDS = [
  {
    id: "playbook",
    tag: "Guide",
    title: "Remote onboarding playbook",
    description: "Step-by-step workflows and templates to wow clients in week one.",
    href: "#"
  },
  {
    id: "templates",
    tag: "Templates",
    title: "Proof-of-work video scripts",
    description: "Record high-converting Loom walkthroughs with ready-made outlines.",
    href: "#"
  },
  {
    id: "salary",
    tag: "Benchmark",
    title: "2025 VA salary benchmarks",
    description: "Transparent rates across executive, CX, and marketing roles worldwide.",
    href: "#"
  }
];

const INSIGHT_CARDS = [
  {
    id: "companies",
    title: "108 remote companies share their hiring playbooks",
    description: "Real-world tactics from teams scaling async-first operations.",
    href: "#"
  },
  {
    id: "workers",
    title: "Remote operators on balancing deep work and life",
    description: "Practical routines from assistants and project leads across five continents.",
    href: "#"
  }
];

const ARTICLE_CARDS = [
  {
    id: "chat-support",
    title: "Remote chat support jobs: 10 companies hiring now",
    summary: "Break into customer support with flexible shifts and paid training.",
    href: "#"
  },
  {
    id: "job-search",
    title: "Job search realities & risks in 2025",
    summary: "Navigate AI screening, scams, and ghosting with proven tactics.",
    href: "#"
  },
  {
    id: "call-center",
    title: "Remote call center roles offering career ladders",
    summary: "15 employers investing in growth paths and wellness budgets.",
    href: "#"
  }
];

const INSIGHT_COMPANIES = ["Codebusters", "Belay", "Envato", "Sticker Mule", "TaxJar", "Appen"];

async function getJobs(): Promise<Job[]> {
  const baseUrl = process.env.API_BASE_URL || "http://localhost:5000/api";
  try {
    const response = await fetch(`${baseUrl}/jobs`, {
      next: { revalidate: 60 }
    });
    if (!response.ok) {
      throw new Error("Failed to load jobs");
    }
    const data = await response.json();
    return data?.data ?? mockedJobs;
  } catch (error) {
    console.error("Failed to fetch jobs", error);
    return mockedJobs;
  }
}

export default async function HomePage() {
  const jobs = await getJobs();
  const visibleJobs = jobs.length > 0 ? jobs : mockedJobs;
  const featuredJobId = visibleJobs[0]?._id ?? "mock-executive-assistant";
  const totalJobs = visibleJobs.length;
  const topJobs = visibleJobs.slice(0, 9);

  const categories = CATEGORY_PRESETS.map((category) => {
    const count = visibleJobs.filter((job) =>
      category.keywords.some((keyword) => job.title.toLowerCase().includes(keyword))
    ).length;

    return {
      ...category,
      count: count || Math.max(1, Math.round(totalJobs / CATEGORY_PRESETS.length))
    };
  });

  return (
    <div className="space-y-16">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <HeroBanner jobsCount={totalJobs} />
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-16 sm:px-6 lg:px-8">
        <section id="categories" className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">Explore remote categories</h2>
            <p className="text-sm leading-6 text-slate-600">
              Join hundreds of operators supporting founders across operations, growth, and customer experience. Pick a lane and stay ahead with curated briefs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.id}
                style={{ background: category.accent }}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {category.count} roles
                  </span>
                </div>
                <p className="text-sm leading-6 text-slate-600">{category.description}</p>
                <Link
                  href="/#jobs"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary/80"
                >
                  View matching roles
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M13.5 5a1 1 0 0 1 0-2h6a.5.5 0 0 1 .5.5v6a1 1 0 1 1-2 0V6.414l-9.793 9.793a1 1 0 0 1-1.414-1.414L16.586 5H13.5Z" />
                    <path d="M21 19a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V3a1 1 0 1 1 2 0v15a1 1 0 0 0 1 1h16Z" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section id="jobs" className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">Recent remote jobs</h2>
            <p className="text-sm leading-6 text-slate-600">
              Fresh roles from remote-first teams hiring virtual assistants, project partners, and customer specialists. Save favourites and apply with proof-driven profiles.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {topJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href={`/apply/${featuredJobId}`}
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-primary/40 hover:text-primary"
            >
              Fast-track my application
            </Link>
          </div>
        </section>

        <section className="overflow-hidden rounded-[32px] bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-700 px-8 py-12 text-white shadow-xl lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-12">
          <div className="max-w-xl space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">Find your best remote match in under 5 minutes.</h2>
            <p className="text-sm leading-6 text-indigo-100">
              Tell us your strengths, upload proof of work, and we’ll surface the briefs you’re most likely to land. No endless forms — just signal.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
            <Link
              href="/register"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-accent/90"
            >
              Create free account
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white"
            >
              I already have an account
            </Link>
          </div>
        </section>

        <section id="resources" className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">Remote resources and insights</h2>
            <p className="text-sm leading-6 text-slate-600">
              Stay sharp with playbooks from leading remote companies and high-performing assistants in the network.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <div className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Company insights
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                Remote teams share how they hire, onboard, and manage async.
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Explore how world-class operators run distributed teams, from standups to salary bands.
              </p>
              <div className="space-y-3">
                {INSIGHT_CARDS.map((card) => (
                  <div key={card.id} className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">{card.title}</p>
                    <p className="text-sm leading-6 text-slate-600">{card.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                {INSIGHT_COMPANIES.map((company) => (
                  <span
                    key={company}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    {company}
                  </span>
                ))}
              </div>
              <Link
                href="#"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary/80"
              >
                See all insights
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M13.5 5a1 1 0 0 1 0-2h6a.5.5 0 0 1 .5.5v6a1 1 0 1 1-2 0V6.414l-9.793 9.793a1 1 0 0 1-1.414-1.414L16.586 5H13.5Z" />
                  <path d="M21 19a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V3a1 1 0 1 1 2 0v15a1 1 0 0 0 1 1h16Z" />
                </svg>
              </Link>
            </div>

            <div className="space-y-4">
              {RESOURCE_CARDS.map((resource) => (
                <div
                  key={resource.id}
                  className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {resource.tag}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{resource.title}</h3>
                  <p className="text-sm leading-6 text-slate-600">{resource.description}</p>
                  <Link
                    href={resource.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary/80"
                  >
                    Access resource
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M13.5 5a1 1 0 0 1 0-2h6a.5.5 0 0 1 .5.5v6a1 1 0 1 1-2 0V6.414l-9.793 9.793a1 1 0 0 1-1.414-1.414L16.586 5H13.5Z" />
                      <path d="M21 19a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V3a1 1 0 1 1 2 0v15a1 1 0 0 0 1 1h16Z" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="articles" className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">Latest remote work articles</h2>
            <p className="text-sm leading-6 text-slate-600">
              Trends, career tips, and verified companies to keep your remote job search sharp.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ARTICLE_CARDS.map((article) => (
              <div
                key={article.id}
                className="flex h-full flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{article.title}</h3>
                <p className="text-sm leading-6 text-slate-600">{article.summary}</p>
                <Link
                  href={article.href}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary/80"
                >
                  Read more
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M13.5 5a1 1 0 0 1 0-2h6a.5.5 0 0 1 .5.5v6a1 1 0 1 1-2 0V6.414l-9.793 9.793a1 1 0 0 1-1.414-1.414L16.586 5H13.5Z" />
                    <path d="M21 19a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V3a1 1 0 1 1 2 0v15a1 1 0 0 0 1 1h16Z" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
