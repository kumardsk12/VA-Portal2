'use client';

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { JobForm } from "@/components/admin/JobForm";
import { JobsTable } from "@/components/admin/JobsTable";
import { ApplicantsTable } from "@/components/admin/ApplicantsTable";
import { adminClient } from "@/lib/adminApi";
import { readUserToken } from "@/lib/auth";
import type { Application, Job } from "@/lib/types";

export function DashboardView() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!readUserToken()) {
      router.replace("/login");
      return;
    }
    void loadJobs();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (selectedJobId) {
      void loadApplicants(selectedJobId);
    }
  }, [selectedJobId]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const client = adminClient();
      const response = await client.get("/jobs");
      const list = response.data?.data ?? [];
      setJobs(list);
      if (!selectedJobId && list.length > 0) {
        setSelectedJobId(list[0]._id);
      }
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const loadApplicants = async (jobId: string) => {
    try {
      const client = adminClient();
      const response = await client.get(`/applications/job/${jobId}`);
      setApplicants(response.data?.data ?? []);
    } catch (err) {
      console.error(err);
      setError("Failed to load applicants.");
    }
  };

  const handleCreateJob = async (payload: Partial<Job>) => {
    const client = adminClient();
    await client.post("/jobs", payload);
    await loadJobs();
  };

  const handleDeleteJob = async (jobId: string) => {
    const client = adminClient();
    await client.delete(`/jobs/${jobId}`);
    if (selectedJobId === jobId) {
      setSelectedJobId(null);
      setApplicants([]);
    }
    await loadJobs();
  };

  const handleUpdateStatus = async (
    applicationId: string,
    status: Application["status"]
  ) => {
    const client = adminClient();
    await client.put(`/applications/${applicationId}`, { status });
    if (selectedJobId) {
      await loadApplicants(selectedJobId);
    }
  };

  const selectedJob = useMemo(
    () => jobs.find((job) => job._id === selectedJobId) ?? null,
    [jobs, selectedJobId]
  );

  if (loading && jobs.length === 0) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-20 text-sm text-slate-500">
          Loading dashboard...
        </div>
      </AdminLayout>
    );
  }

  if (error && jobs.length === 0) {
    return (
      <AdminLayout>
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-center text-sm text-rose-600">
          {error}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <section className="grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <JobForm onSubmit={handleCreateJob} submitLabel="Publish job" />
          <JobsTable
            jobs={jobs}
            onEdit={(job) => setSelectedJobId(job._id)}
            onDelete={handleDeleteJob}
          />
        </div>
        <div className="space-y-6">
          {selectedJob ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-2xl font-semibold text-slate-900">{selectedJob.title}</h2>
              <p className="mt-2 text-sm text-slate-500">
                {selectedJob.shortDescription}
              </p>
              <p className="mt-3 text-xs uppercase tracking-widest text-indigo-600">
                Rating {selectedJob.rating.toFixed(1)} ⭐ — {selectedJob.appliedCount} applied
              </p>
            </div>
          ) : null}
          <ApplicantsTable
            jobId={selectedJobId ?? ""}
            applicants={applicants}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
      </section>
    </AdminLayout>
  );
}
