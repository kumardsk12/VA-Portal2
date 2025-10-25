import Link from "next/link";
import { ApplicantInfoForm } from "@/components/forms/ApplicantInfoForm";
import type { Job } from "@/lib/types";
import { formatDate, formatRating, getApplyByDate } from "@/lib/utils";
import { findMockJobById } from "@/lib/mockData";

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
    const data = await response.json();
    return data?.data ?? null;
  } catch (error) {
    console.error(error);
    return findMockJobById(id);
  }
}

export default async function ApplyPage({ params }: { params: { id: string } }) {
  const job = await getJob(params.id);

  const applyByDate = getApplyByDate(job?.expiresOn);
  const applyByLabel = formatDate(applyByDate);

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">Job not found</h1>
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
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Step 1 of 2
        </span>
        <h1 className="text-2xl font-semibold text-slate-900">Apply for {job.title}</h1>
        <p className="text-sm leading-6 text-slate-600">{job.shortDescription}</p>
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
            💵 $10 – $50 per hour
          </span>
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sky-700">
            ⏱️ 35 hours per week
          </span>
          {applyByLabel ? (
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-amber-700">
              📅 Apply by {applyByLabel}
            </span>
          ) : null}
        </div>
        <span className="inline-flex w-fit items-center gap-1 rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold text-primary">
          <span aria-hidden="true">★</span>
          {formatRating(job.rating)}
        </span>
      </div>

      <ApplicantInfoForm jobId={job._id} />
    </div>
  );
}
