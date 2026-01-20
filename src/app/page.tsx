import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/config/runtime";

// Root page redirects to default locale
export default function RootPage() {
  redirect(`/${DEFAULT_LOCALE}`);
}
