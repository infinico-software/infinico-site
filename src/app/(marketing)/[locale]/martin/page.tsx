import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROFILES, Locale, LOCALES } from "@/config/runtime";
import { ProfileLinkTree } from "@/components/ProfileLinkTree";

interface ProfilePageProps {
  params: Promise<{ locale: string }>;
}

const profile = PROFILES.martin;

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = LOCALES.includes(locale as Locale)
    ? (locale as Locale)
    : "en";

  return {
    title: `${profile.name} | Infinico Software`,
    description: profile.role[validLocale],
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function MartinLocalePage({ params }: ProfilePageProps) {
  const { locale } = await params;

  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center py-16">
      <ProfileLinkTree profile={profile} locale={locale as Locale} />
    </main>
  );
}
