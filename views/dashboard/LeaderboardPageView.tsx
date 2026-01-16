"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Trophy, Medal } from "lucide-react";

export const LeaderboardPageView = () => {
  const [activeTab, setActiveTab] = useState<"global" | "friends">("global");

  const globalLeaderboard = [
    {
      id: 1,
      rank: 1,
      name: "Tolulope Adekoya",
      points: 2480,
      avatar: "/img/dashboard/home/Profile-Image.png",
      streak: 15,
    },
    {
      id: 2,
      rank: 2,
      name: "Chioma Okonkwo",
      points: 2150,
      avatar: "/img/dashboard/home/Profile-Image.png",
      streak: 12,
    },
    {
      id: 3,
      rank: 3,
      name: "Olutoye Aboaba",
      points: 1890,
      avatar: "/img/dashboard/home/Profile-Image.png",
      streak: 8,
    },
    {
      id: 4,
      rank: 4,
      name: "Adekunle Johnson",
      points: 1750,
      avatar: "/img/dashboard/home/Profile-Image.png",
      streak: 10,
    },
    {
      id: 5,
      rank: 5,
      name: "Favour Okafor",
      points: 1620,
      avatar: "/img/dashboard/home/Profile-Image.png",
      streak: 7,
    },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return "from-yellow-400 to-yellow-600";
    if (rank === 2) return "from-gray-300 to-gray-500";
    if (rank === 3) return "from-orange-300 to-orange-600";
    return "from-gray-100 to-gray-300";
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return "bg-yellow-50";
    if (rank === 2) return "bg-gray-50";
    if (rank === 3) return "bg-orange-50";
    return "bg-white";
  };

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Leaderboard
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          See how you rank among other students
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("global")}
          className={`pb-3 px-4 font-medium border-b-2 transition ${
            activeTab === "global"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Global
        </button>
        <button
          onClick={() => setActiveTab("friends")}
          className={`pb-3 px-4 font-medium border-b-2 transition ${
            activeTab === "friends"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Friends
        </button>
      </div>

      {/* YOUR RANK CARD */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-6 md:p-8">
        <p className="text-sm opacity-90 mb-2">Your Current Rank</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-4xl md:text-5xl font-bold">#47</p>
            <p className="text-sm opacity-90 mt-2">
              1,245 Points • 5 Day Streak
            </p>
          </div>
          <Trophy size={60} className="opacity-20" />
        </div>
      </div>

      {/* LEADERBOARD TABLE */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Rank
                </th>
                <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Student
                </th>
                <th className="px-4 md:px-6 py-4 text-right text-sm font-semibold text-gray-600">
                  Points
                </th>
                <th className="px-4 md:px-6 py-4 text-right text-sm font-semibold text-gray-600">
                  Streak
                </th>
              </tr>
            </thead>
            <tbody>
              {globalLeaderboard.map((user) => (
                <tr
                  key={user.id}
                  className={`border-b border-gray-200 last:border-b-0 ${getRankBg(
                    user.rank
                  )} hover:bg-opacity-80 transition`}
                >
                  <td className="px-4 md:px-6 py-4">
                    <div
                      className={`w-8 md:w-10 h-8 md:h-10 rounded-full bg-gradient-to-br ${getRankColor(
                        user.rank
                      )} flex items-center justify-center text-white font-bold text-sm`}
                    >
                      {user.rank <= 3 && <Medal size={16} />}
                      {user.rank > 3 && user.rank}
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={user.avatar}
                        alt={user.name}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                      <span className="font-medium text-gray-900">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                    <span className="font-bold text-lg text-gray-900">
                      {user.points.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                    <span className="text-sm font-medium text-gray-600">
                      🔥 {user.streak} days
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
