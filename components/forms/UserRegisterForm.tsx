'use client';

import { ChangeEvent, FormEvent, useState } from "react";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/api";
import { storeUserSession } from "@/lib/auth";
import type { ApiResponse, AuthSession } from "@/lib/types";

export function UserRegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError(null);

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      setPending(false);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      setPending(false);
      return;
    }

    try {
      const { data } = await apiClient.post<ApiResponse<AuthSession>>(
        "/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password
        }
      );

      if (!data?.data) {
        throw new Error(data?.message || "Unexpected response");
      }

      storeUserSession(data.data);
      router.push("/");
    } catch (err) {
      console.error(err);
      if (isAxiosError(err)) {
        if (err.response?.status === 409) {
          setError("An account with this email already exists. Try signing in.");
        } else {
          const message =
            typeof err.response?.data?.message === "string"
              ? err.response.data.message
              : "Registration failed. Please try again.";
          setError(message);
        }
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Join the network
        </span>
        <h2 className="text-2xl font-semibold text-slate-900">Create your free account</h2>
        <p className="text-sm leading-6 text-slate-600">
          Save roles, receive tailored recommendations, and fast-track your applications.
        </p>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      ) : null}

      <div className="space-y-4">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Full name</span>
          <input
            value={form.name}
            onChange={updateField("name")}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Email address</span>
          <input
            type="email"
            value={form.email}
            onChange={updateField("email")}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="block space-y-2">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
            <span>Password</span>
            <span className="text-xs font-medium text-slate-400">Use at least 8 characters, including a number.</span>
          </div>
          <input
            type="password"
            value={form.password}
            onChange={updateField("password")}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Confirm password</span>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={updateField("confirmPassword")}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
