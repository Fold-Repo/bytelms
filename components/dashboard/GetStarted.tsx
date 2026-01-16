"use client";

import React, { useState } from "react";
import { IoMdCheckmark } from "react-icons/io";

interface Task {
  id: number;
  text: string;
  done: boolean;
}

interface GetStartedProps {
  initialTasks?: Task[];
  onTaskToggle?: (id: number) => void;
}

export const GetStarted: React.FC<GetStartedProps> = ({
  initialTasks = [
    { id: 1, text: "Complete your first test", done: false },
    { id: 2, text: "Refer a friend", done: false },
    { id: 3, text: "Set the needed subject", done: true },
  ],
  onTaskToggle = () => {},
}) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    onTaskToggle(id);
  };

  return (
    <div className="bg-white border  border-[#E0E0E0] rounded-2xl p-4 md:p-5 shadow-sm">
      <h3 className="font-semibold mb-2">Get Started</h3>
      <p className="font-normal mb-4 text-xs md:text-sm">
        Get settled in by working through this list
      </p>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className="flex items-center justify-between text-xs md:text-sm font-medium cursor-pointer rounded-xl p-3 border bg-white hover:bg-gray-50 transition"
          >
            <span
              className={`text-xs md:text-sm transition ${
                task.done ? "line-through text-gray-400" : "text-gray-700"
              }`}
            >
              {task.text}
            </span>
            <span
              className={`
                          flex items-center justify-center
                          w-4 h-4 rounded-full transition
                          ${task.done ? "bg-green-600" : "bg-gray-300"}
                        `}
            >
              <IoMdCheckmark size={14} className="text-white" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
