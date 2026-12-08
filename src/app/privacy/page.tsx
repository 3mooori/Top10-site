import type { Metadata } from "next";
import { LegalView } from "@/components/PageText";
export const metadata: Metadata = { title: "Privacybeleid" };
export default function Page() {
  return <LegalView kind="privacy" />;
}
