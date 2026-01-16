"use client";

import React, { useState } from "react";
import { Button } from "@/components";
import { BookOpen, Download, Star } from "lucide-react";

export const MaterialView = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "videos", "notes", "pdfs", "books"];

  const materials = [
    {
      id: 1,
      title: "JAMB Mathematics Complete Guide",
      type: "PDF",
      subject: "Mathematics",
      rating: 4.8,
      downloads: 1250,
      size: "2.5 MB",
    },
    {
      id: 2,
      title: "English Grammar Video Series",
      type: "Video",
      subject: "English",
      rating: 4.9,
      downloads: 2100,
      size: "450 MB",
    },
    {
      id: 3,
      title: "Biology Lab Practicals Notes",
      type: "Notes",
      subject: "Biology",
      rating: 4.6,
      downloads: 890,
      size: "1.2 MB",
    },
    {
      id: 4,
      title: "Chemistry Equations Handbook",
      type: "PDF",
      subject: "Chemistry",
      rating: 4.7,
      downloads: 1560,
      size: "3.1 MB",
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Study Materials
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Access comprehensive study materials and resources
        </p>
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 md:px-4 py-2 rounded-full capitalize transition text-sm md:text-base ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MATERIALS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {materials.map((material) => (
          <div
            key={material.id}
            className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 hover:shadow-lg transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <BookOpen size={20} className="text-blue-600 md:w-6 md:h-6" />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                    {material.title}
                  </h3>
                  <p className="text-xs text-gray-500">{material.subject}</p>
                </div>
              </div>
              <span className="text-xs font-bold bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {material.type}
              </span>
            </div>

            <div className="space-y-2 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-yellow-400 md:w-4 md:h-4" />
                <span className="text-xs md:text-sm">
                  {material.rating} • {material.downloads} downloads
                </span>
              </div>
              <p className="text-xs text-gray-500">{material.size}</p>
            </div>

            <Button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 text-sm">
              <Download size={14} />
              Download
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
