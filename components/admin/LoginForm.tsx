'use client';

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/api";
import { storeUserSession } from "@/lib/auth";
import type { ApiResponse, AuthSession } from "@/lib/types";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const { data } = await apiClient.post<ApiResponse<AuthSession>>("/auth/login", {
        email,
        password
      });
      if (!data?.data) {
        throw new Error("Missing token");
      }
      storeUserSession(data.data);
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Login failed. Check your credentials and try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-card"
    >
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Admin sign in</h2>
        <p className="mt-2 text-sm text-slate-500">
          Manage job postings and review applicant submissions.
        </p>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Email address
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          className="rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="admin@vajobs.com"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className="rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-indigo-100"
          placeholder="••••••••"
        />
      </label>
      {error ? <p className="text-sm font-medium text-rose-500">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
