'use client';

import type { Job } from "@/lib/types";

type Props = {
  jobs: Job[];
  onEdit: (job: Job) => void;
  onDelete: (jobId: string) => Promise<void>;
};

export function JobsTable({ jobs, onEdit, onDelete }: Props) {
  const handleDelete = async (jobId: string) => {
    if (!confirm("Delete this job posting?")) return;
    await onDelete(jobId);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              Job
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              Rating
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              Applicants
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {jobs.map((job) => (
            <tr key={job._id} className="hover:bg-slate-50">
              <td className="px-6 py-4">
                <div className="font-semibold text-slate-900">{job.title}</div>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                  {job.shortDescription}
                </p>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-slate-700">
                {job.rating.toFixed(1)} ⭐
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {job.appliedCount}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => onEdit(job)}
                    className="rounded-full border border-indigo-200 px-4 py-2 font-semibold text-indigo-600 hover:bg-indigo-50"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(job._id)}
                    className="rounded-full border border-rose-200 px-4 py-2 font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {jobs.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center text-sm text-slate-500">
                No jobs posted yet. Create a new role to get started.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
