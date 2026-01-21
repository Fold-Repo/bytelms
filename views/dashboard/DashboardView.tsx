"use client";

import React, { useState } from "react";
import { ContinueLearning } from "@/components/dashboard/ContinueLearning";
import { RecommendedSection } from "@/components/dashboard/RecommendedSection";
import { MaterialSection } from "@/components/dashboard/MaterialSection";
import { GetStarted } from "@/components/dashboard/GetStarted";
import { Streak } from "@/components/dashboard/Streak";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { StrengthGraph } from "@/components/dashboard/StrengthGraph";

export const DashboardView = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete your first test", done: false },
    { id: 2, text: "Refer a friend", done: false },
    { id: 3, text: "Set the needed subject", done: true },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <main
      className="
        w-full
        max-w-[1440px]
        mx-auto
        min-h-screen
        px-4 md:px-6
        py-4 md:py-6
        flex
        flex-col
        lg:flex-row
        gap-6
      "
    >
      {/* ================= LEFT / MAIN ================= */}
      <section className="flex-1 space-y-6 md:space-y-10">
        <ContinueLearning />
        <RecommendedSection />
        <MaterialSection />
      </section>

      {/* ================= RIGHT PANEL ================= */}
      <aside
        className="
          w-full
          lg:w-[300px]
          flex-shrink-0
          space-y-4 md:space-y-6
          order-last md:order-last
        "
      >
        <GetStarted initialTasks={tasks} onTaskToggle={toggleTask} />
        <Streak days={1} />
        <Leaderboard season={1} daysLeft={56} />
        <StrengthGraph />
      </aside>
    </main>
  );
};
