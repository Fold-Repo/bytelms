"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components";
import { UserPlus, MessageCircle, Trophy, Trash2 } from "lucide-react";

export const FriendsView = () => {
  const [friends, setFriends] = useState([
    {
      id: 1,
      name: "Tolulope Adekoya",
      status: "online",
      lastSeen: "now",
      points: 2480,
      avatar: "/img/dashboard/home/Profile-Image.png",
    },
    {
      id: 2,
      name: "Chioma Okonkwo",
      status: "offline",
      lastSeen: "2 hours ago",
      points: 2150,
      avatar: "/img/dashboard/home/Profile-Image.png",
    },
    {
      id: 3,
      name: "Olutoye Aboaba",
      status: "online",
      lastSeen: "now",
      points: 1890,
      avatar: "/img/dashboard/home/Profile-Image.png",
    },
  ]);

  const suggestedFriends = [
    {
      id: 4,
      name: "Adekunle Johnson",
      points: 1750,
      avatar: "/img/dashboard/home/Profile-Image.png",
      mutual: 3,
    },
    {
      id: 5,
      name: "Favour Okafor",
      points: 1620,
      avatar: "/img/dashboard/home/Profile-Image.png",
      mutual: 2,
    },
  ];

  const removeFriend = (id: number) => {
    setFriends(friends.filter((f) => f.id !== id));
  };

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Friends
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Connect with other learners and compare progress
        </p>
      </div>

      {/* MY FRIENDS */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-8">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-lg font-semibold text-gray-900">My Friends</h2>
          <span className="text-sm text-gray-600">({friends.length})</span>
        </div>

        <div className="space-y-4">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-3 md:gap-4 flex-1">
                <div className="relative">
                  <Image
                    src={friend.avatar}
                    alt={friend.name}
                    width={40}
                    height={40}
                    className="rounded-full md:w-12 md:h-12"
                  />
                  <div
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      friend.status === "online"
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                    {friend.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {friend.status === "online"
                      ? "Online"
                      : `Last seen ${friend.lastSeen}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <div className="text-right mr-2 md:mr-4">
                  <p className="text-sm font-bold text-gray-900">
                    {friend.points}
                  </p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
                <Button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200">
                  <MessageCircle size={18} />
                </Button>
                <Button
                  onPress={() => removeFriend(friend.id)}
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {friends.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No friends yet. Add some friends to start comparing!
          </div>
        )}
      </div>

      {/* SUGGESTED FRIENDS */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 md:mb-6">
          Suggested Friends
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {suggestedFriends.map((friend) => (
            <div
              key={friend.id}
              className="border border-gray-200 rounded-xl p-4 md:p-6 hover:shadow-lg transition text-center"
            >
              <Image
                src={friend.avatar}
                alt={friend.name}
                width={56}
                height={56}
                className="rounded-full mx-auto mb-4 md:w-16 md:h-16"
              />
              <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">
                {friend.name}
              </h3>
              <div className="flex items-center justify-center gap-2 mb-4 text-sm text-gray-600">
                <Trophy size={14} />
                <span>{friend.points} points</span>
              </div>
              <p className="text-xs text-gray-500 mb-4">
                {friend.mutual} mutual friends
              </p>
              <Button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 text-sm">
                <UserPlus size={14} />
                Add Friend
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
