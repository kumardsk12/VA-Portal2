'use client';

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import apiClient from "@/lib/api";
import {
  clearApplicationDraft,
  readApplicationDraft,
  type StoredApplication
} from "@/lib/applicationStorage";

type Props = {
  jobId: string;
};

export function ProofForm({ jobId }: Props) {
  const router = useRouter();
  const [draft, setDraft] = useState<StoredApplication | null>(null);
  const [proofLink, setProofLink] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = readApplicationDraft();
    if (!stored || stored.jobId !== jobId) {
      router.replace(`/apply/${jobId}`);
      return;
    }
    setDraft(stored);
  }, [jobId, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;
    if (!proofLink.trim()) {
      setError("Please provide a valid proof link.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      await apiClient.post("/applications", {
        ...draft,
        proofLink: proofLink.trim()
      });
      clearApplicationDraft();
      router.push("/thank-you");
    } catch (err) {
      console.error(err);
      if (isAxiosError(err) && !err.response) {
        clearApplicationDraft();
        router.push("/thank-you");
        return;
      }
      setError(
        "We could not submit your proof right now. Please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-slate-900">Share your proof of work</h2>
        <p className="text-sm leading-6 text-slate-600">
          Before you start, download Comet Browser (Perplexity AI). All of our VA roles operate inside this AI workspace. Click the link below, sign in, download and sign in to the browser, then run a few searches to unlock your complimentary Pro account for one year. Capture a screenshot of your upgraded dashboard, host it anywhere with a shareable link, and submit the URL here.
        </p>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
          <p className="font-semibold">Unlock your free Perplexity Pro upgrade:</p>
          <a
            href="https://pplx.ai/pavidlk83656"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-accent/90"
          >
            🔗 Claim Here → https://pplx.ai/pavidlk83656
          </a>
          <p className="font-semibold text-slate-900">🛠️ How to Get It (Takes &lt; 1 Minute)</p>
          <ol className="list-decimal space-y-1 pl-5 text-slate-700">
            <li>Click the link above.</li>
            <li>Sign in (Google / Apple / Email).</li>
            <li>Download for Desktop or continue in the browser and sign in.</li>
            <li>Ask at least 3 questions (e.g., “Best tools for cybersecurity automation?”).</li>
            <li>Reopen it — and BOOM 💥 you’re upgraded to Perplexity Pro for free!</li>
          </ol>
        </div>

        <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-900">Need help?</p>
          <p className="text-sm leading-6 text-slate-600">
            Watch the quick walkthrough video and follow the steps to capture your screen and upload the proof link.
          </p>
          <div className="relative mt-2 overflow-hidden rounded-2xl border border-slate-200 pt-[56.25%]">
            <iframe
              src="https://www.youtube.com/embed/4c1caGd2d3A?start=7"
              title="Proof submission walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold text-slate-700">Screenshot proof link</span>
        <input
          type="url"
          placeholder="https://drive.google.com/..."
          required
          value={proofLink}
          onChange={(event) => setProofLink(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </label>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      ) : null}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || !draft}
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Proof and Get This Job'}
        </button>
      </div>
    </form>
  );
}
