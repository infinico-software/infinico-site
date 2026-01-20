import { Metadata } from "next";
import { PROFILES } from "@/config/runtime";
import ProfileLinkTree from "@/components/ProfileLinkTree";

const profile = PROFILES.felipe;

export const metadata: Metadata = {
  title: `${profile.name} | Infinico Software`,
  description: profile.role.en,
  robots: {
    index: true,
    follow: true,
  },
};

export default function FelipePage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center py-16">
      <ProfileLinkTree person="felipe" />
    </main>
  );
}
