'use client';

import Link from "next/link";
import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { clearUserSession } from "@/lib/auth";

type Props = {
  children: ReactNode;
};

export function AdminLayout({ children }: Props) {
  const router = useRouter();

  const handleLogout = () => {
    clearUserSession();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/admin/dashboard" className="text-lg font-semibold text-slate-900">
            VA Portal Admin
          </Link>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <Link
              href="/"
              className="rounded-full px-4 py-2 font-medium text-indigo-600 hover:bg-indigo-50"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800"
            >
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
