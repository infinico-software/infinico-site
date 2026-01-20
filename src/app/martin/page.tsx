import { Metadata } from "next";
import { PROFILES, DEFAULT_LOCALE } from "@/config/runtime";
import { ProfileLinkTree } from "@/components/ProfileLinkTree";

const profile = PROFILES.martin;

export const metadata: Metadata = {
  title: `${profile.name} | Infinico Software`,
  description: profile.role.en,
  robots: {
    index: true,
    follow: true,
  },
};

export default function MartinPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center py-16">
      <ProfileLinkTree profile={profile} locale={DEFAULT_LOCALE} />
    </main>
  );
}
