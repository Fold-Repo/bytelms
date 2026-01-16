import { PracticeView } from "@/views/dashboard/PracticeView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice - Byte LMS",
};

export default function PracticePage() {
  return <PracticeView />;
}
