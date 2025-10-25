import Link from "next/link";
import { UserRegisterForm } from "@/components/forms/UserRegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
      <UserRegisterForm />
      <p className="text-center text-sm leading-6 text-slate-600">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
          Sign in here
        </Link>
      </p>
    </div>
  );
}
