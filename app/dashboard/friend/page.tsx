import { FriendsView } from "@/views/dashboard/FriendsView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Friends - Byte LMS",
};

export default function FriendsPage() {
  return <FriendsView />;
}
