import { PerformanceView } from "@/views/dashboard/PerformanceView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance - Byte LMS",
};

export default function PerformancePage() {
  return <PerformanceView />;
}
