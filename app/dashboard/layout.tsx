"use client";

import { NavBar, SideBar } from "@/components/dashboard/";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen">
      {/* SIDEBAR */}
      <aside className="w-52 bg-gray-100 border-r border-gray-200 ">
        <SideBar />
      </aside>

      {/* MAIN AREA */}
      <div className="flex flex-1 flex-col bg-white">
        {/* NAVBAR */}
        <NavBar />

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
