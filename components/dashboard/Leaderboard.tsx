"use client";

import React from "react";
import Image from "next/image";

interface LeaderboardUser {
  id: number;
  name: string;
  points: number;
  avatar: string;
  rank: number;
}

interface LeaderboardProps {
  season: number;
  daysLeft: number;
  users?: LeaderboardUser[];
  onViewMore?: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  season = 1,
  daysLeft = 56,
  users = [
    {
      id: 1,
      rank: 1,
      name: "Tolulope Adekoya",
      points: 80,
      avatar: "/img/dashboard/Profile-Image2.jpg",
    },
    {
      id: 2,
      rank: 2,
      name: "Olutoye Aboaba",
      points: 50,
      avatar: "/img/dashboard/home/Profile-Image.png",
    },
    {
      id: 3,
      rank: 3,
      name: "Tolulope Adekoya",
      points: 80,
      avatar: "/img/dashboard/Profile-Image2.jpg",
    },
  ],
}) => {
  return (
    <div className="w-full bg-white rounded-2xl p-3 border  border-[#E0E0E0] shadow-sm">
      <h3 className="font-semibold mb-1">National league</h3>
      <p className="text-xs text-gray-500 mb-4">
        Season {season} • {daysLeft} days left
      </p>

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="
              flex items-center justify-between
              gap-3
              rounded-xl
              border border-[#E0E0E0]
              bg-white
              p-2
              shadow-sm
              hover:bg-gray-100 transition
              transition
            "
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex-shrink-0 bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                {user.rank}
              </span>

              <Image
                src={user.avatar}
                alt="avatar"
                width={28}
                height={28}
                className="rounded-full border border-gray-300 flex-shrink-0"
              />

              <span className="text-xs font-medium ">{user.name}</span>
            </div>

            {/* RIGHT – POINTS */}
            <span className="flex-shrink-0 text-sm font-semibold text-gray-700 whitespace-nowrap">
              {user.points} Pts
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
