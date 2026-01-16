"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Subject {
  name: string;
  rating: number; // 0-100
}

interface StrengthGraphProps {
  subjects?: Subject[];
}

export const StrengthGraph: React.FC<StrengthGraphProps> = ({
  subjects = [
    { name: "Mathematics", rating: 50 },
    { name: "English", rating: 42 },
    { name: "Science", rating: 90 },
    { name: "History", rating: 30 },
    { name: "Art", rating: 10 },
    { name: "Geography", rating: 25 },
    { name: "Computer Science", rating: 13 },
    { name: "Physical Education", rating: 13 },
  ],
}) => {
  const [selectedExam, setSelectedExam] = useState("WEAC");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const examOptions = ["WEAC", "JAMB", "NECO"];

  return (
    <div className="w-full bg-white rounded-2xl p-3 border border-neutral-200 shadow-sm">
      {/* STRENGTH GRAPH SECTION */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Strength graph</h3>
          {/* Custom Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 text-xs border border-neutral-200 rounded-lg px-2 py-1 bg-gray-100 hover:bg-gray-200 transition"
            >
              <span>{selectedExam}</span>
              <Image
                src="/img/dashboard/home/arrow-down-01-round.png"
                alt="dropdown arrow"
                width={12}
                height={12}
                className={`transition-transform ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isDropdownOpen && (
              <div className="absolute top-full mt-1 right-0 bg-white border border-neutral-200 rounded-lg shadow-lg z-10 min-w-[80px]">
                {examOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSelectedExam(option);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Take more test for a more accurate reading
        </p>

        {/* GRAPH SECTION */}
        <div className="w-full flex items-center justify-center relative pt-10">
          {/* SVG Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100"
            height="100"
            viewBox="0 0 242 242"
            fill="none"
            className="absolute"
          >
            <path
              d="M229.9 121C236.583 121 242.063 115.569 241.396 108.92C238.622 81.2651 226.386 55.2666 206.56 35.4401C183.868 12.7482 153.091 2.42282e-06 121 0C88.9088 -2.42282e-06 58.132 12.7482 35.4401 35.4401C15.6136 55.2666 3.37807 81.2651 0.604162 108.92C-0.0627967 115.569 5.41735 121 12.1 121C18.7826 121 24.1219 115.562 24.9549 108.931C27.6214 87.7081 37.2668 67.8373 52.5521 52.5521C70.7056 34.3985 95.327 24.2 121 24.2C146.673 24.2 171.294 34.3985 189.448 52.5521C204.733 67.8373 214.379 87.7081 217.045 108.931C217.878 115.562 223.217 121 229.9 121Z"
              fill="#E0E0E0"
              fillOpacity="0.4"
            />
            <path
              d="M91.3831 16.2047C89.5657 9.77396 82.8491 5.97745 76.6319 8.42778C56.0938 16.5223 38.0835 30.1155 24.6391 47.8181C11.1948 65.5208 2.93452 86.5188 0.649761 108.476C-0.0418692 115.123 5.41814 120.574 12.1007 120.598C18.7833 120.623 24.1427 115.204 25.0003 108.577C27.1604 91.8848 33.6474 75.9693 43.9113 62.4545C54.1752 48.9397 67.7655 38.4188 83.2653 31.8577C89.4193 29.2526 93.2005 22.6355 91.3831 16.2047Z"
              fill="#4D4FE1"
            />
          </svg>

          {/* Score Text */}
          <div className="relative flex items-baseline gap-1 z-10">
            <span className="text-2xl font-bold text-neutral-900 leading-[1.57]">
              40
            </span>
            <span className="text-base text-neutral-400 leading-[1.57]">
              /100
            </span>
          </div>
        </div>
      </div>

      {/* PERFORMANCE RATINGS SECTION */}
      <div>
        <div className="space-y-3">
          {subjects.map((subject, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-xs font-medium min-w-24">
                {subject.name}
              </span>
              {/* Rating Bar */}
              <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-500 h-full transition-all"
                  style={{ width: `${subject.rating}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
