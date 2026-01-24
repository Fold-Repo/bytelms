"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IoMdCheckmark } from "react-icons/io";

interface StreakProps {
  days: number;
  flameImage?: string;
}

export const Streak: React.FC<StreakProps> = ({
  days = 1,
  flameImage = "/img/dashboard/home/flame.png",
}) => {
  const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];

  const [completedDays, setCompletedDays] = useState<boolean[]>(() => {
    const completed = new Array(7).fill(false);
    for (let i = 0; i < Math.min(days, 7); i++) {
      completed[i] = true;
    }
    return completed;
  });

  return (
    <div className="bg-white rounded-2xl border  border-[#E0E0E0] p-4 md:p-5 shadow-sm flex flex-col">
      <div className="flex justify-between items-center pb-4 md:pb-14">
        <div>
          <h3 className="font-semibold text-xs md:text-sm ">
            {days} day{days !== 1 ? "s" : ""} streak
          </h3>
        </div>
        <Image src={flameImage} alt="streak" width={32} height={32} />
      </div>
      <div className="flex justify-between mt-4">
        {daysOfWeek.map((day, index) => (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => {
              setCompletedDays((prev) => {
                const newCompleted = [...prev];
                newCompleted[index] = !newCompleted[index];
                return newCompleted;
              });
            }}
          >
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full transition ${
                completedDays[index] ? "bg-green-600" : "bg-gray-300"
              }`}
            >
              {completedDays[index] ? (
                <IoMdCheckmark size={14} className="text-white" />
              ) : null}
            </div>
            <span className="text-xs text-gray-700 mt-1">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
