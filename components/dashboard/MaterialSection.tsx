"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MaterialItem {
  id: string;
  img: string;
}

interface MaterialSectionProps {
  items?: MaterialItem[];
  onViewAll?: () => void;
}

export const MaterialSection: React.FC<MaterialSectionProps> = ({
  items = [
    {
      id: "1",
      img: "/img/dashboard/home/Material-Card.png",
    },
    {
      id: "2",
      img: "/img/dashboard/home/Material-Card(1).png",
    },
    {
      id: "3",
      img: "/img/dashboard/home/Material-Card(2).png",
    },
    {
      id: "4",
      img: "/img/dashboard/home/Material-Card.png",
    },
    {
      id: "5",
      img: "/img/dashboard/home/Material-Card(1).png",
    },
    {
      id: "6",
      img: "/img/dashboard/home/Material-Card(2).png",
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
        <h2 className="text-base md:text-lg font-semibold">Material</h2>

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
            className="w-[180px] md:w-[230px] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <Image
              src={item.img}
              alt="Material card"
              width={180}
              height={140}
              className="w-full h-[320px] object-cover rounded-2xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
