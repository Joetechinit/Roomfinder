import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in — RoomFinder",
  description: "Sign in to your RoomFinder account to see your bookings and saved hotels.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to see your bookings and saved hotels.
          </p>
          <AuthForm mode="login" />
          <p className="mt-6 text-center text-sm text-slate-500">
            New to RoomFinder?{" "}
            <Link href="/auth/signup" className="font-bold text-royal-600 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
