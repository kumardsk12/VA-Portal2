import Link from "next/link";
import type { Job } from "@/lib/types";
import {
  formatAppliedCount,
  formatDate,
  formatRating,
  getApplyByDate
} from "@/lib/utils";

type Props = {
  job: Job;
};

export function JobCard({ job }: Props) {
  const applyByDate = getApplyByDate(job.expiresOn);
  const applyByLabel = formatDate(applyByDate);

  return (
    <article className="flex h-full flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <span aria-hidden="true">★</span>
          {formatRating(job.rating)}
        </span>
        <span>{formatAppliedCount(job.appliedCount)} applying</span>
        {applyByLabel ? (
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
            Apply by {applyByLabel}
          </span>
        ) : null}
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">{job.title}</h2>
        <p className="text-sm leading-6 text-slate-600">{job.shortDescription}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Remote", "Full-time", "USD $10 – $50/hr"].map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
          >
            {chip}
          </span>
        ))}
      </div>

      <ul className="space-y-2 text-sm text-slate-600">
        {job.requirements?.slice(0, 2).map((requirement) => (
          <li key={requirement} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
            <span className="leading-6">{requirement}</span>
          </li>
        ))}
      </ul>

      <div className="h-px w-full bg-slate-200" />

      <div className="flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Requires laptop, reliable internet, and Comet Browser for proof tasks.</p>
        <Link
          href={`/job/${job._id}`}
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
