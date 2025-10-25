'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  clearUserSession,
  readUserSession,
  subscribeToAuthChanges
} from "@/lib/auth";
import type { AuthSession } from "@/lib/types";

const navigation = [
  { href: "/#jobs", label: "Jobs" },
  { href: "/#categories", label: "Categories" },
  { href: "/#resources", label: "Resources" },
  { href: "/#articles", label: "Guides" }
];

export function SiteHeader() {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(readUserSession());
    const unsubscribe = subscribeToAuthChanges(() => {
      setSession(readUserSession());
    });
    return unsubscribe;
  }, []);

  const handleSignOut = () => {
    clearUserSession();
    setSession(null);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold text-slate-900 transition hover:text-slate-600">
          VA Portal
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {session ? (
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-slate-500 sm:inline">
              Hi, {session.user.name.split(" ")[0] || "there"}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              Create account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
