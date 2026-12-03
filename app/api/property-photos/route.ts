import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import { getPropertyPhotoRows } from "@/lib/data";

/**
 * /api/property-photos — a property's carousel photos.
 *
 * GET ?slug= — the photo rows for the owner photo manager.
 * POST — add a photo, two ways:
 *   (a) file upload (multipart form, field "file"): the file goes to
 *       the Supabase Storage bucket "property-photos" and the public
 *       URL is stored. The bucket is created by migration 002; until
 *       it exists the upload fails with a clear message and the owner
 *       uses (b) instead.
 *   (b) URL (form field "url" or JSON { url }): the URL is stored
 *       as-is. Use this for photos already hosted elsewhere.
 * PATCH — { id, isPrimary? } sets the cover photo (the property's
 *   image follows the primary photo).
 * DELETE ?id= — remove a photo row (and its stored file when it lives
 *   in our bucket).
 *
 * Only the owning owner or an admin may call any of these.
 */

const BUCKET = "property-photos";
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function propertyFor(
  supabase: ReturnType<typeof getServerSupabase>,
  slug: string,
  userId: string,
  isAdmin: boolean
) {
  const { data, error } = await supabase
    .from("properties")
    .select("id,slug,claimed_by")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  const row = data as { id: string; slug: string; claimed_by: string | null };
  if (!isAdmin && row.claimed_by !== userId) return null;
  return row;
}

export async function GET(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slug) return apiError("Choose a property.", 400);

  try {
    const supabase = getServerSupabase();
    const property = await propertyFor(supabase, slug, user.id, user.role === "admin");
    if (!property) return apiError("Property not found.", 404);
    const photos = await getPropertyPhotoRows(property.id);
    return NextResponse.json({ photos: photos ?? [] });
  } catch {
    return apiError("Could not load the photos.", 500);
  }
}

export async function POST(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  const contentType = request.headers.get("content-type") ?? "";
  let slug = "";
  let url = "";
  let file: File | null = null;
  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      slug = asString(form.get("slug"));
      url = asString(form.get("url"));
      const maybeFile = form.get("file");
      if (maybeFile instanceof File && maybeFile.size > 0) file = maybeFile;
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      slug = asString(body.slug);
      url = asString(body.url);
    }
  } catch {
    return apiError("The photo could not be read.", 400);
  }
  if (!slug) return apiError("Choose a property.", 400);

  try {
    const supabase = getServerSupabase();
    const property = await propertyFor(supabase, slug, user.id, user.role === "admin");
    if (!property) return apiError("Property not found.", 404);

    let publicUrl = url;
    if (file) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return apiError("Please upload a JPG, PNG or WebP photo.", 400);
      }
      if (file.size > MAX_FILE_BYTES) {
        return apiError("That photo is over 8 MB. Please use a smaller file.", 400);
      }
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${property.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, bytes, { contentType: file.type, upsert: false });
      if (uploadError) {
        return apiError(
          "Photo upload is not ready yet (the photo storage has not been set up). Add the photo by URL instead, or ask the admin to run migration 002.",
          503
        );
      }
      const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(path);
      publicUrl = publicData.publicUrl;
    }
    if (!publicUrl || !/^https?:\/\//i.test(publicUrl)) {
      return apiError("Add a photo file or a photo URL starting with http:// or https://.", 400);
    }

    const existing = await getPropertyPhotoRows(property.id);
    const sortOrder = (existing ?? []).length;
    const isPrimary = sortOrder === 0;
    const { data: photo, error: insertError } = await supabase
      .from("property_photos")
      .insert({
        property_id: property.id,
        url: publicUrl,
        sort_order: sortOrder,
        is_primary: isPrimary,
      })
      .select("id,url,sort_order,is_primary")
      .single();
    if (insertError || !photo) {
      return apiError("Could not save the photo. Please try again.", 500);
    }
    if (isPrimary) {
      await supabase
        .from("properties")
        .update({ image: publicUrl })
        .eq("id", property.id);
    }
    return NextResponse.json({ ok: true, photo }, { status: 201 });
  } catch {
    return apiError("Could not save the photo. Please try again.", 500);
  }
}

export async function PATCH(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The request could not be read.", 400);
  }
  const photoId = asString(body.id);
  const slug = asString(body.slug);
  if (!photoId || !slug) return apiError("Choose a photo.", 400);

  try {
    const supabase = getServerSupabase();
    const property = await propertyFor(supabase, slug, user.id, user.role === "admin");
    if (!property) return apiError("Property not found.", 404);

    if (body.isPrimary === true) {
      const { data: photo, error: photoError } = await supabase
        .from("property_photos")
        .select("id,url")
        .eq("id", photoId)
        .eq("property_id", property.id)
        .maybeSingle();
      if (photoError || !photo) return apiError("Photo not found.", 404);
      await supabase
        .from("property_photos")
        .update({ is_primary: false })
        .eq("property_id", property.id);
      await supabase
        .from("property_photos")
        .update({ is_primary: true })
        .eq("id", photoId);
      await supabase
        .from("properties")
        .update({ image: (photo as { url: string }).url })
        .eq("id", property.id);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not update the photo.", 500);
  }
}

export async function DELETE(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  const params = new URL(request.url).searchParams;
  const photoId = params.get("id") ?? "";
  const slug = params.get("slug") ?? "";
  if (!photoId || !slug) return apiError("Choose a photo.", 400);

  try {
    const supabase = getServerSupabase();
    const property = await propertyFor(supabase, slug, user.id, user.role === "admin");
    if (!property) return apiError("Property not found.", 404);

    const { data: photo } = await supabase
      .from("property_photos")
      .select("id,url,is_primary")
      .eq("id", photoId)
      .eq("property_id", property.id)
      .maybeSingle();
    if (!photo) return apiError("Photo not found.", 404);

    const { error: deleteError } = await supabase
      .from("property_photos")
      .delete()
      .eq("id", photoId);
    if (deleteError) return apiError("Could not delete the photo.", 500);

    // Best effort: remove the stored file too when it lives in our bucket.
    const photoUrl = (photo as { url: string }).url;
    const marker = `/storage/v1/object/public/${BUCKET}/`;
    const markerIndex = photoUrl.indexOf(marker);
    if (markerIndex >= 0) {
      const path = photoUrl.slice(markerIndex + marker.length);
      await supabase.storage.from(BUCKET).remove([decodeURIComponent(path)]);
    }
    // If the cover photo was deleted, fall back to the next photo.
    if ((photo as { is_primary: boolean }).is_primary) {
      const remaining = await getPropertyPhotoRows(property.id);
      const next = (remaining ?? [])[0];
      if (next) {
        await supabase
          .from("properties")
          .update({ image: next.url })
          .eq("id", property.id);
        await supabase
          .from("property_photos")
          .update({ is_primary: true })
          .eq("id", next.id);
      }
    }
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not delete the photo.", 500);
  }
}
