"use client";

import React, { useState } from "react";
import { Button } from "@/components";
import { Search, Filter } from "lucide-react";

export const PracticeView = () => {
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  const exams = [
    {
      id: "jamb",
      name: "JAMB",
      icon: "/img/dashboard/sidebarIcons/practice.png",
      subjects: 15,
    },
    {
      id: "waec",
      name: "WAEC",
      icon: "/img/dashboard/sidebarIcons/practice.png",
      subjects: 12,
    },
    {
      id: "neco",
      name: "NECO",
      icon: "/img/dashboard/sidebarIcons/practice.png",
      subjects: 10,
    },
  ];

  const subjects = [
    {
      id: 1,
      name: "Mathematics",
      questions: 150,
      avgScore: "75%",
      lastAttempt: "2 days ago",
    },
    {
      id: 2,
      name: "English",
      questions: 120,
      avgScore: "82%",
      lastAttempt: "1 week ago",
    },
    {
      id: 3,
      name: "Biology",
      questions: 180,
      avgScore: "68%",
      lastAttempt: "3 days ago",
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Practice
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Start practicing with various exams and subjects
        </p>
      </div>

      {/* EXAM SELECTION */}
      <div className="bg-white rounded-2xl p-4 md:p-6 border border-gray-200">
        <h2 className="text-base md:text-lg font-semibold mb-4">
          Select Exam Type
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {exams.map((exam) => (
            <button
              key={exam.id}
              onClick={() => setSelectedExam(exam.id)}
              className={`p-4 md:p-6 rounded-xl border-2 transition ${
                selectedExam === exam.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-2xl md:text-3xl mb-3">{exam.name}</div>
              <p className="text-xs md:text-sm text-gray-600">
                {exam.subjects} subjects
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search subjects..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button className="px-4 md:px-6 py-2 rounded-lg bg-gray-200 text-gray-700 flex items-center gap-2">
          <Filter size={16} />
          Filter
        </Button>
      </div>

      {/* SUBJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
              {subject.name}
            </h3>
            <div className="space-y-2 mb-4 text-xs md:text-sm text-gray-600">
              <p>📚 {subject.questions} Questions</p>
              <p>⭐ Average: {subject.avgScore}</p>
              <p>📅 Last: {subject.lastAttempt}</p>
            </div>
            <Button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Start Practice
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
