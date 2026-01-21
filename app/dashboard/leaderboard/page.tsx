import { LeaderboardPageView } from "@/views/dashboard/LeaderboardPageView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard - Byte LMS",
};

export default function LeaderboardPage() {
  return <LeaderboardPageView />;
}
