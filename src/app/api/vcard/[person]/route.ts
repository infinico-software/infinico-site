import { NextRequest, NextResponse } from "next/server";
import { PROFILES, DEFAULT_LOCALE } from "@/config/runtime";

interface RouteParams {
  params: Promise<{ person: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { person } = await params;
  const profile = PROFILES[person];

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  // Generate vCard content
  const vcard = generateVCard(profile);

  // Return as downloadable .vcf file
  return new NextResponse(vcard, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.vcard.firstName}_${profile.vcard.lastName}.vcf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function generateVCard(profile: (typeof PROFILES)[string]): string {
  const { vcard, email, phone, linkedin, github } = profile;

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${vcard.lastName};${vcard.firstName};;;`,
    `FN:${vcard.firstName} ${vcard.lastName}`,
    `ORG:${vcard.organization}`,
    `TITLE:${vcard.title[DEFAULT_LOCALE]}`,
    `EMAIL;TYPE=WORK:${email}`,
    `TEL;TYPE=CELL:+${phone}`,
    `URL:${vcard.website}`,
  ];

  if (linkedin) {
    lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${linkedin}`);
  }

  if (github) {
    lines.push(`X-SOCIALPROFILE;TYPE=github:${github}`);
  }

  lines.push("END:VCARD");

  return lines.join("\r\n");
}
