import { DashboardView } from "../../views/dashboard/DashboardView";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  return <DashboardView />;
}
