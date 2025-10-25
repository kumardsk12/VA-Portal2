import Link from "next/link";
import type { Job } from "@/lib/types";
import {
  formatAppliedCount,
  formatDate,
  formatRating,
  getApplyByDate
} from "@/lib/utils";
import { findMockJobById } from "@/lib/mockData";

type JobResponse = {
  data: Job;
};

async function getJob(id: string): Promise<Job | null> {
  if (id.startsWith("mock-")) {
    return findMockJobById(id);
  }
  const baseUrl = process.env.API_BASE_URL || "http://localhost:5000/api";
  try {
    const response = await fetch(`${baseUrl}/jobs/${id}`, {
      cache: "no-store"
    });
    if (!response.ok) {
      throw new Error("Failed to load job");
    }
    const data = (await response.json()) as JobResponse;
    return data?.data ?? null;
  } catch (error) {
    console.error("Failed to fetch job", error);
    return findMockJobById(id);
  }
}

export default async function JobDetailsPage({
  params
}: {
  params: { id: string };
}) {
  const job = await getJob(params.id);

  const applyByDate = getApplyByDate(job?.expiresOn);
  const applyByLabel = formatDate(applyByDate);

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">Job not found</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The job you are looking for may have been removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
        >
          Back to listings
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <span aria-hidden="true">★</span>
            {formatRating(job.rating)}
          </span>
          <span>{formatAppliedCount(job.appliedCount)}</span>
        </div>

        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{job.title}</h1>

        <div className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
            💵 $10 – $50 per hour
          </span>
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs text-sky-700">
            ⏱️ 35 hours per week
          </span>
          {applyByLabel ? (
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
              📅 Apply by {applyByLabel}
            </span>
          ) : null}
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
          💻 <strong>Note:</strong> Applicants must have a laptop and install <strong>Comet Browser</strong> to complete tasks.
        </div>

        <p className="text-sm leading-7 text-slate-600">{job.description}</p>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Requirements</h2>
          {job.requirements?.length ? (
            <ul className="space-y-2 text-sm text-slate-600">
              {job.requirements.map((requirement) => (
                <li key={requirement} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="leading-6">{requirement}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-6 text-slate-600">No specific requirements listed.</p>
          )}
        </div>

        <div className="h-px w-full bg-slate-200" />

        <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>Ready to move forward? Share your details and proof of work to get started.</p>
          <Link
            href={`/apply/${job._id}`}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Apply for job
          </Link>
        </div>
      </article>
    </div>
  );
}
