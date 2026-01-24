"use client";

import React from "react";
import Image from "next/image";

interface ContinueLearningProps {
  exam?: {
    image: string;
    title: string;
    question: number;
    progress: number;
  };
}

export const ContinueLearning: React.FC<ContinueLearningProps> = ({
  exam = {
    image: "/img/dashboard/home/learning.png",
    title: "JAMB Mathematics 2023",
    question: 15,
    progress: 32,
  },
}) => {
  return (
    <div>
      <h2 className="text-base md:text-lg font-semibold mb-4">
        Continue learning
      </h2>

      <div
        className="
        flex flex-col md:flex-row gap-4 md:gap-6
        rounded-[16px]
        border border-[#E0E0E0]
        bg-white
        shadow-[0_-1.2px_0_0_#E0E0E0,-2px_0_0_0_#E0E0E0,3px_5px_0_0_#E0E0E0]
        p-4 md:p-5
      "
      >
        <div className="w-full md:w-[280px] h-[200px] md:h-[230px] rounded-xl bg-gray-100 flex items-center justify-center">
          <Image
            src={exam.image}
            alt="Learning"
            width={260}
            height={200}
            className="object-contain"
          />
        </div>

        <div className="flex flex-col justify-between flex-1">
          <div>
            <span
              className="
            text-xs font-semibold
            bg-[linear-gradient(91deg,#E6AE06_0%,#4D4FE1_101.28%)]
            bg-clip-text
            text-transparent
          "
            >
              KEEP YOUR STREAK ALIVE!
            </span>

            <h3 className="text-lg md:text-xl font-bold mt-1">{exam.title}</h3>

            <p className="text-xs md:text-sm text-gray-500 mt-1">
              You stopped at{" "}
              <span className="text-white bg-[#4d4fe1] p-1 rounded-md font-medium">
                Question {exam.question}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* PROGRESS HEADER */}
            <div className="flex justify-end items-center">
              <span className="text-xs md:text-sm font-normal text-gray-500">
                {exam.progress}% Completed
              </span>
            </div>

            {/* DASHED PROGRESS BAR */}
            <div className="h-2 w-full rounded-full border border-dashed border-gray-300 overflow-hidden">
              <div className="h-full w-[100px] bg-blue-600 rounded-full" />
            </div>

            {/* BUTTON ALIGN RIGHT */}
            <div className="flex justify-end">
              <button className="px-3 md:px-4 py-2 rounded-xl bg-yellow-400 text-xs md:text-sm font-normal">
                Resume Test
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
