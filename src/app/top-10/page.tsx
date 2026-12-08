import type { Metadata } from "next";
import RankingList from "@/components/RankingList";
export const metadata: Metadata = { title: "Top 10 bestsellers" };
export default function Page() {
  return <RankingList />;
}
