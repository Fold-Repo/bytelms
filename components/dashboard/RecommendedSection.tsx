"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, BookOpen, Clock } from "lucide-react";

interface RecommendedItem {
  id: string;
  img: string;
  title: string;
  tag: string;
  questions: number;
  duration: number;
  yearRange: string;
}

interface RecommendedSectionProps {
  items?: RecommendedItem[];
  onViewAll?: () => void;
}

export const RecommendedSection: React.FC<RecommendedSectionProps> = ({
  items = [
    {
      id: "1",
      img: "/img/dashboard/home/learning.png",
      title: "Mathematics",
      tag: "WAEC",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "2",
      img: "/img/dashboard/home/bio.png",
      title: "Biology",
      tag: "JAMB",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "3",
      img: "/img/dashboard/home/learning.png",
      title: "Physics",
      tag: "WAEC",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "4",
      img: "/img/dashboard/home/bio.png",
      title: "Chemistry",
      tag: "JAMB",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "5",
      img: "/img/dashboard/home/learning.png",
      title: "English",
      tag: "WAEC",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "6",
      img: "/img/dashboard/home/bio.png",
      title: "Geography",
      tag: "JAMB",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "7",
      img: "/img/dashboard/home/learning.png",
      title: "History",
      tag: "WAEC",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "8",
      img: "/img/dashboard/home/bio.png",
      title: "Economics",
      tag: "JAMB",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
    {
      id: "9",
      img: "/img/dashboard/home/learning.png",
      title: "Literature",
      tag: "WAEC",
      questions: 50,
      duration: 45,
      yearRange: "1990 – 2026",
    },
  ],
  onViewAll = () => {},
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const itemsPerPage = 3;
    const totalPages = Math.ceil(items.length / itemsPerPage);
    if (dir === "left" && currentPage > 0) {
      setCurrentPage(currentPage - 1);
    } else if (dir === "right" && currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base md:text-lg font-semibold">
          Recommended for you
        </h2>

        <div className="flex items-center gap-2">
          <p className="text-sm text-gray-600">View All</p>

          {/* BUTTON GROUP */}
          <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1">
            <button
              onClick={() => scroll("left")}
              disabled={currentPage === 0}
              className={`
            hover:text-gray-600
            transition
            ${currentPage === 0 ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={currentPage >= Math.ceil(items.length / 3) - 1}
              className={`hover:text-gray-600 transition ${
                currentPage >= Math.ceil(items.length / 3) - 1
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        {items.slice(currentPage * 3, (currentPage + 1) * 3).map((item) => (
          <div
            key={item.id}
            className="w-[180px] md:w-[230px] rounded-2xl bg-white border  border-[#E0E0E0] p-2 shadow-sm hover:shadow-md transition"
          >
            <div className="h-[100px] md:h-[140px] rounded-xl bg-gray-100 flex items-center justify-center">
              <Image src={item.img} alt={item.title} width={150} height={120} />
            </div>

            <div className="flex justify-between items-center mt-3">
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-600">
                {item.tag}
              </span>
            </div>

            <div className="text-xs text-gray-500 flex gap-3 mt-1">
              <span className="flex items-center gap-1">
                <BookOpen size={12} />
                {item.questions} Qs
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {item.duration} Mins
              </span>
            </div>

            <p className="text-xs text-gray-400 mt-6 flex justify-between">
              Questions from:{" "}
              <strong className="text-black font-semibold">
                {item.yearRange}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
