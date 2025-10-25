import Link from "next/link";
import { UserLoginForm } from "@/components/forms/UserLoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
      <UserLoginForm />
      <p className="text-center text-sm leading-6 text-slate-600">
        Don&apos;t have an account yet?{' '}
        <Link href="/register" className="font-semibold text-primary hover:text-primary/80">
          Create one now
        </Link>
      </p>
    </div>
  );
}
