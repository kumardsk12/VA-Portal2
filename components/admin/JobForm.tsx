'use client';

import { FormEvent, useState } from "react";
import type { Job } from "@/lib/types";

type Props = {
  initialJob?: Partial<Job>;
  onSubmit: (payload: Partial<Job>) => Promise<void>;
  submitLabel?: string;
};

export function JobForm({ initialJob, onSubmit, submitLabel = "Save job" }: Props) {
  const [title, setTitle] = useState(initialJob?.title ?? "");
  const [shortDescription, setShortDescription] = useState(
    initialJob?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(initialJob?.description ?? "");
  const [requirements, setRequirements] = useState(
    initialJob?.requirements?.join("\n") ?? ""
  );
  const [rating, setRating] = useState(
    initialJob?.rating?.toString() ?? "4.8"
  );
  const [appliedCount, setAppliedCount] = useState(
    initialJob?.appliedCount?.toString() ?? "0"
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      await onSubmit({
        title: title.trim(),
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        requirements: requirements
          .split(/\n+/)
          .map((value) => value.trim())
          .filter(Boolean),
        rating: Number(rating) || 4.8,
        appliedCount: Number(appliedCount) || 0
      });
      setTitle(initialJob?.title ?? "");
      setShortDescription(initialJob?.shortDescription ?? "");
      setDescription(initialJob?.description ?? "");
      setRequirements(initialJob?.requirements?.join("\n") ?? "");
      setRating(initialJob?.rating?.toString() ?? "4.8");
      setAppliedCount(initialJob?.appliedCount?.toString() ?? "0");
    } catch (err) {
      console.error(err);
      setError("Unable to save job. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Post a new job</h2>
        <p className="mt-1 text-sm text-slate-500">
          Define the role details, rating, and highlight key requirements.
        </p>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Job title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="Executive Virtual Assistant"
          required
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Short description
        <textarea
          value={shortDescription}
          onChange={(event) => setShortDescription(event.target.value)}
          className="min-h-[80px] rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="Highlight the key outcome applicants will deliver."
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Full description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="min-h-[160px] rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="Include responsibilities, tools, working hours, etc."
          required
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Requirements (one per line)
        <textarea
          value={requirements}
          onChange={(event) => setRequirements(event.target.value)}
          className="min-h-[120px] rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="3+ years in remote admin support\nExpert in Notion and Slack"
        />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Rating (1-5)
          <input
            value={rating}
            type="number"
            min={1}
            max={5}
            step={0.1}
            onChange={(event) => setRating(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Applied count
          <input
            value={appliedCount}
            type="number"
            min={0}
            onChange={(event) => setAppliedCount(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </label>
      </div>

      {error ? <p className="text-sm font-medium text-rose-500">{error}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
