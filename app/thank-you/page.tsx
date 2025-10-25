import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg space-y-6 rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-600">
          ✓
        </div>
        <h1 className="text-3xl font-semibold text-slate-900">Thanks! Your application is in.</h1>
        <p className="text-sm leading-6 text-slate-600">
          We received your details and proof link. Our hiring team will review everything within 24 hours and send your onboarding instructions once approved.
        </p>
        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-800">
          Please watch your inbox (and spam folder) for status updates — if you don’t hear back after 24 hours, reply to this email and we’ll fast-track it.
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Browse more jobs
          </Link>
          <a
            href="mailto:hello@vajobs.com"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-primary/40 hover:text-primary"
          >
            Contact support
          </a>
        </div>
      </div>
    </div>
  );
}
