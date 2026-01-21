import { MaterialView } from "@/views/dashboard/MaterialView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Materials - Byte LMS",
};

export default function MaterialPage() {
  return <MaterialView />;
}
