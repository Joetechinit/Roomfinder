import type { Metadata } from "next";
import Link from "next/link";
import { OwnerQuickSignup } from "@/components/auth/OwnerQuickSignup";

export const metadata: Metadata = {
  title: "List your property — RoomFinder",
  description:
    "Create a hotel owner account in seconds — just an email or a username and a password — then claim your hotel or list it as new.",
};

/**
 * The short owner path: a signed-out visitor who wants to list a
 * hotel lands here from "List your property" in the header, the
 * homepage, or the owner dashboard. Two fields only — email or
 * username + password — then straight to the properties-to-claim
 * list. The full Guest / Hotel owner sign-up at /auth/signup stays
 * as the guest path.
 */
export default function ListPropertyPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-900">List your property</h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">
            Create your hotel owner account — just an email or a username
            and a password. Then pick your hotel from the list to claim it,
            or list it as new. Our team visits and verifies every hotel in
            person before guests can see it.
          </p>
          <OwnerQuickSignup />
          <p className="mt-6 text-center text-sm text-slate-500">
            Just looking for a stay?{" "}
            <Link href="/auth/signup" className="font-bold text-royal-600 hover:underline">
              Create a guest account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
