import type { Metadata } from "next";
import { LegalView } from "@/components/PageText";
export const metadata: Metadata = { title: "Voorwaarden" };
export default function Page() {
  return <LegalView kind="terms" />;
}
