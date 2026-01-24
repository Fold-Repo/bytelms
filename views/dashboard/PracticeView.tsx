"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
} from "@heroicons/react/24/outline";
import { BookOpen, Clock } from "lucide-react";

interface PracticeItem {
  id: string;
  img: string;
  title: string;
  tag: string;
  questions: number;
  duration: number;
  yearRange: string;
}

const filterOptions = ["All", "WAEC", "JAMB", "IELTS"];

const practiceItems: PracticeItem[] = [
  {
    id: "1",
    img: "/img/dashboard/practice/mathe.png",
    title: "Mathematics",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "2",
    img: "/img/dashboard/practice/biology.png",
    title: "Biology",
    tag: "JAMB",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "3",
    img: "/img/dashboard/practice/mathe.png",
    title: "Physics",
    tag: "IELTS",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "4",
    img: "/img/dashboard/practice/english.png",
    title: "English",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "5",
    img: "/img/dashboard/practice/biology.png",
    title: "Biology",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "6",
    img: "/img/dashboard/practice/english.png",
    title: "Listening",
    tag: "IELTS",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "7",
    img: "/img/dashboard/practice/government.png",
    title: "Government",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "8",
    img: "/img/dashboard/practice/english.png",
    title: "Speaking",
    tag: "IELTS",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "9",
    img: "/img/dashboard/practice/english.png",
    title: "Writing",
    tag: "IELTS",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "10",
    img: "/img/dashboard/practice/english.png",
    title: "Reading",
    tag: "IELTS",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "11",
    img: "/img/dashboard/practice/geography.png",
    title: "Geography",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "12",
    img: "/img/dashboard/practice/computer.png",
    title: "Computer Science",
    tag: "JAMB",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "13",
    img: "/img/dashboard/practice/chemistry.png",
    title: "Chemistry",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "18",
    img: "/img/dashboard/practice/computer.png",
    title: "Computer Science",
    tag: "JAMB",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "14",
    img: "/img/dashboard/practice/chemistry.png",
    title: "Chemistry",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },

  {
    id: "15",
    img: "/img/dashboard/practice/english.png",
    title: "Literature",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "16",
    img: "/img/dashboard/practice/english.png",
    title: "History",
    tag: "WAEC",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
  {
    id: "17",
    img: "/img/dashboard/practice/computer.png",
    title: "Computer Science",
    tag: "JAMB",
    questions: 50,
    duration: 45,
    yearRange: "1990 – 2026",
  },
];

export const PracticeView = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = practiceItems.filter((item) => {
    const filter = activeFilter.toLowerCase();
    const search = searchQuery.toLowerCase();

    const matchesFilter = filter === "all" || item.tag.toLowerCase() === filter;

    const matchesSearch =
      !search ||
      item.title.toLowerCase().includes(search) ||
      item.tag.toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  const clearFilters = () => {
    setActiveFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Practice Library</h1>
        <p className="text-gray-600">
          Select a subject to begin your first session and learn more about how
          ready you are.
        </p>
      </div>

      {/* FILTER + SEARCH */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        {/* FILTERS */}
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm uppercase transition-colors ${
                activeFilter === filter
                  ? "bg-black text-white"
                  : "border border-gray-300 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <div className="absolute inset-y-0 left-3 flex items-center">
              <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="search"
              placeholder="Search subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={clearFilters}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            title="Clear all filters"
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-[#E0E0E0] p-4 shadow-sm hover:shadow-md transition group"
          >
            <div className="relative h-[140px] rounded-xl overflow-hidden mb-4">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover"
              />
              <button className="absolute top-2 right-2 bg-white rounded-lg p-1.5 shadow-md hover:shadow-lg transition opacity-0 group-hover:opacity-100 duration-200 z-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="22"
                  viewBox="0 0 21 25"
                  fill="none"
                >
                  <path
                    d="M0.75 19.3943V9.74212C0.75 5.50319 0.75 3.38373 2.11684 2.06687C3.48367 0.75 5.68356 0.75 10.0833 0.75C14.4831 0.75 16.683 0.75 18.0498 2.06687C19.4167 3.38373 19.4167 5.50319 19.4167 9.74212V19.3943C19.4167 22.0844 19.4167 23.4295 18.515 23.911C16.769 24.8434 13.4937 21.7327 11.9383 20.7961C11.0363 20.253 10.5852 19.9814 10.0833 19.9814C9.58144 19.9814 9.13041 20.253 8.22834 20.7961C6.67293 21.7327 3.39771 24.8434 1.65166 23.911C0.75 23.4295 0.75 22.0844 0.75 19.3943Z"
                    stroke="#1A1A1A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full text-white ${
                  item.tag === "WAEC"
                    ? "bg-[#11105B]"
                    : item.tag === "JAMB"
                      ? "bg-[#009442]"
                      : item.tag === "IELTS"
                        ? "bg-[#C7002B]"
                        : "bg-blue-100 text-blue-600"
                }`}
              >
                {item.tag}
              </span>
            </div>

            <div className="text-xs text-gray-500 flex gap-3 mb-4">
              <span className="flex items-center gap-1">
                <BookOpen size={12} />
                {item.questions} Qs
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {item.duration} Mins
              </span>
            </div>

            <p className="text-xs text-gray-400 flex justify-between">
              Questions from:
              <strong className="text-black font-semibold">
                {item.yearRange}
              </strong>
            </p>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <p className="text-center text-gray-400 mt-10">No subjects found.</p>
      )}
    </div>
  );
};
