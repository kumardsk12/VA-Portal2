import Link from "next/link";
import { ProofForm } from "@/components/forms/ProofForm";

export default function ProofPage({ params }: { params: { id: string } }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Step 2 of 2
        </span>
        <h1 className="text-2xl font-semibold text-slate-900">Submit your proof of work</h1>
        <p className="text-sm leading-6 text-slate-600">
          Need to update your details?{' '}
          <Link href={`/apply/${params.id}`} className="font-semibold text-primary hover:text-primary/80">
            Go back
          </Link>
          .
        </p>
      </div>

      <ProofForm jobId={params.id} />
    </div>
  );
}
