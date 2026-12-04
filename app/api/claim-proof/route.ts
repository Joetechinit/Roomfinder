import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * POST /api/claim-proof — upload a proof document for a claim
 * (hotel owner only). The file goes into the private `claim-proofs`
 * storage bucket (created by migration 003) — never a public bucket,
 * because a CAC certificate or utility bill is sensitive. Returns
 * the storage path, which the claim form sends with the claim.
 *
 * GET /api/claim-proof?path=… — admin only. Returns a 60-second
 * signed URL for one proof document, so the admin can open it from
 * the claims queue without the bucket ever going public.
 *
 * Limits: PDF, JPG or PNG, at most 5 MB.
 */

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
]);
const EXTENSIONS: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
};

function fileName(userId: string, ext: string): string {
  const safeUser = userId.replace(/[^a-z0-9-]/gi, "").slice(0, 12) || "owner";
  return `${safeUser}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
}

export async function POST(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return apiError("The file could not be read.", 400);
  }
  const file = form.get("file");
  if (!(file instanceof File)) {
    return apiError("Choose a file to upload.", 400);
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return apiError("The proof must be a PDF, JPG or PNG file.", 400);
  }
  if (file.size > MAX_BYTES) {
    return apiError("The file must be at most 5 MB.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const path = fileName(user.id, EXTENSIONS[file.type] ?? "pdf");
    const bytes = new Uint8Array(await file.arrayBuffer());
    const { error } = await supabase.storage
      .from("claim-proofs")
      .upload(path, bytes, { contentType: file.type, upsert: false });
    if (error) {
      const message = String(error.message ?? "");
      if (/bucket not found/i.test(message)) {
        return apiError(
          "Proof uploads are not set up yet — paste a link to the document instead.",
          503
        );
      }
      return apiError("Could not upload the file. Please try again.", 500);
    }
    return NextResponse.json({ path }, { status: 201 });
  } catch {
    return apiError("Could not upload the file. Please try again.", 500);
  }
}

export async function GET(request: Request) {
  const user = await requireRole(request, ["admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }
  const path = new URL(request.url).searchParams.get("path") ?? "";
  if (!path || path.includes("..")) {
    return apiError("Choose a document.", 400);
  }
  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase.storage
      .from("claim-proofs")
      .createSignedUrl(path, 60);
    if (error || !data?.signedUrl) {
      return apiError("Could not open that document.", 404);
    }
    return NextResponse.redirect(data.signedUrl);
  } catch {
    return apiError("Could not open that document.", 500);
  }
}
