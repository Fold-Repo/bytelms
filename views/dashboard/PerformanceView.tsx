"use client";

import React from "react";
import { BarChart3, TrendingUp, Award, Target } from "lucide-react";

export const PerformanceView = () => {
  const stats = [
    {
      label: "Total Tests",
      value: "45",
      icon: Target,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Average Score",
      value: "78%",
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Best Score",
      value: "95%",
      icon: Award,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      label: "Weakest Area",
      value: "Grammar",
      icon: BarChart3,
      color: "bg-red-100 text-red-600",
    },
  ];

  const recentTests = [
    {
      id: 1,
      subject: "Mathematics",
      date: "2024-01-10",
      score: 85,
      questions: 50,
      time: "45 mins",
    },
    {
      id: 2,
      subject: "English",
      date: "2024-01-09",
      score: 92,
      questions: 40,
      time: "35 mins",
    },
    {
      id: 3,
      subject: "Biology",
      date: "2024-01-08",
      score: 76,
      questions: 60,
      time: "50 mins",
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Performance
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Track your learning progress and performance
        </p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 hover:shadow-lg transition"
            >
              <div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}
              >
                <Icon size={20} className="md:w-6 md:h-6" />
              </div>
              <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* PERFORMANCE CHART PLACEHOLDER */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 md:mb-6">
          Performance Over Time
        </h2>
        <div className="h-48 md:h-64 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center text-gray-500 text-sm md:text-base">
          📊 Chart visualization goes here
        </div>
      </div>

      {/* RECENT TESTS */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 md:mb-6">
          Recent Tests
        </h2>
        <div className="space-y-4">
          {recentTests.map((test) => (
            <div
              key={test.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                  {test.subject}
                </h3>
                <p className="text-sm text-gray-600">
                  {test.date} • {test.questions} questions • {test.time}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl md:text-2xl font-bold text-gray-900">
                  {test.score}%
                </p>
                <p
                  className={`text-xs font-medium ${
                    test.score >= 80 ? "text-green-600" : "text-orange-600"
                  }`}
                >
                  {test.score >= 80 ? "Excellent" : "Good"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
