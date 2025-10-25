'use client';

import { useState } from "react";
import type { Application } from "@/lib/types";

type Props = {
  jobId: string;
  applicants: Application[];
  onUpdateStatus: (applicationId: string, status: Application["status"]) => Promise<void>;
};

const statuses: Application["status"][] = [
  "Pending",
  "Reviewed",
  "Approved",
  "Rejected"
];

export function ApplicantsTable({ jobId, applicants, onUpdateStatus }: Props) {
  const [pendingId, setPendingId] = useState<string | null>(null);

  const handleStatusChange = async (
    applicationId: string,
    status: Application["status"]
  ) => {
    setPendingId(applicationId);
    try {
      await onUpdateStatus(applicationId, status);
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Applicants for job #{jobId.slice(-6)}
        </h3>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {applicants.length} total
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {applicants.map((app) => (
          <div key={app._id} className="grid gap-4 px-6 py-5 md:grid-cols-4">
            <div>
              <p className="font-semibold text-slate-900">{app.name}</p>
              <p className="text-sm text-slate-500">{app.email}</p>
            </div>
            <div className="text-sm text-slate-600">
              <p>Experience: {app.experience} yrs</p>
              {app.upworkProfile ? (
                <a
                  href={app.upworkProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-indigo-600 hover:underline"
                >
                  Upwork Profile
                </a>
              ) : null}
              {app.freelanceProfile ? (
                <a
                  href={app.freelanceProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-indigo-600 hover:underline"
                >
                  Freelance Profile
                </a>
              ) : null}
            </div>
            <div className="text-sm">
              <a
                href={app.proofLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-200 px-3 py-1 font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                View Proof
              </a>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={app.status}
                onChange={(event) =>
                  handleStatusChange(app._id, event.target.value as Application["status"])
                }
                className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
                disabled={pendingId === app._id}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
        {applicants.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500">
            No applicants yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}
