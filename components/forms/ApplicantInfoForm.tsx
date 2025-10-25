'use client';

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { saveApplicationDraft } from "@/lib/applicationStorage";

type Props = {
  jobId: string;
};

export function ApplicantInfoForm({ jobId }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    experience: "",
    upworkProfile: "",
    freelanceProfile: ""
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    const experience = Number(form.experience);
    if (Number.isNaN(experience) || experience < 1 || experience > 10) {
      setError("Experience must be between 1 and 10 years.");
      return;
    }

    saveApplicationDraft({
      jobId,
      name: form.name.trim(),
      email: form.email.trim(),
      experience,
      upworkProfile: form.upworkProfile.trim() || undefined,
      freelanceProfile: form.freelanceProfile.trim() || undefined
    });

    router.push(`/apply/${jobId}/proof`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-slate-900">Tell us about you</h2>
        <p className="text-sm leading-6 text-slate-600">
          Share your experience so we can fast-track your application.
        </p>
      </div>

      <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-800">
        ⚠️ <strong>Next Step:</strong> Follow the instructions carefully. You’ll need to download <strong>Comet Browser</strong> and submit the required proof to start your job.
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Full name</span>
          <input
            placeholder="Jane Doe"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Email address</span>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="flex flex-col gap-2 md:col-span-1">
          <span className="text-sm font-semibold text-slate-700">Experience (years)</span>
          <input
            type="number"
            min={1}
            max={10}
            placeholder="3"
            value={form.experience}
            onChange={(event) => setForm((prev) => ({ ...prev, experience: event.target.value }))}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Upwork profile (optional)</span>
          <input
            type="url"
            placeholder="https://www.upwork.com/freelancers/..."
            value={form.upworkProfile}
            onChange={(event) => setForm((prev) => ({ ...prev, upworkProfile: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Freelance profile (optional)</span>
          <input
            type="url"
            placeholder="https://portfolio.com/you"
            value={form.freelanceProfile}
            onChange={(event) => setForm((prev) => ({ ...prev, freelanceProfile: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      ) : null}

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
        >
          Next
        </button>
      </div>
    </form>
  );
}
