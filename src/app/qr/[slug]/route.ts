import { NextRequest, NextResponse } from "next/server";
import { isValidQrSlug } from "@/config/runtime";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;

  // Check if slug is valid (exists in PROFILES)
  if (isValidQrSlug(slug)) {
    // Redirect to the profile page with 302 (temporary redirect)
    // This allows future flexibility to change destinations
    return NextResponse.redirect(new URL(`/${slug}`, request.url), 302);
  }

  // If slug doesn't exist, redirect to contact page
  return NextResponse.redirect(new URL("/en/contact", request.url), 302);
}
