import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create a guest account — RoomFinder",
  description:
    "Create a free RoomFinder guest account to keep your bookings in one place.",
};

/**
 * Guest registration ONLY. Every account created here is a guest
 * (role "customer") — there is no role choice on this page. Hotel
 * owners register only at /auth/list-property, so the two sides can
 * never be mixed up.
 */
export default function SignupPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">
            A free guest account — book stays across Lagos and keep your
            bookings in one place.
          </p>
          <AuthForm mode="signup" />
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-bold text-royal-600 hover:underline">
              Sign in
            </Link>
          </p>
          <p className="mt-3 text-center text-sm text-slate-500">
            Own a hotel?{" "}
            <Link
              href="/auth/list-property"
              className="font-bold text-royal-600 hover:underline"
            >
              List your property
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
