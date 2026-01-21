"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_CONSTANT } from "@/constants";

const navItems = [
  {
    name: "Home",
    href: "/dashboard",
    icon: "/img/dashboard/sidebarIcons/home.png",
    activeIcon: "/img/dashboard/sidebarIcons/home-blue.png",
  },
  {
    name: "Practice",
    href: "/dashboard/practice",
    icon: "/img/dashboard/sidebarIcons/practice.png",
    activeIcon: "/img/dashboard/sidebarIcons/practice-blue.png",
  },
  {
    name: "Materials",
    href: "/dashboard/material",
    icon: "/img/dashboard/sidebarIcons/material.png",
    activeIcon: "/img/dashboard/sidebarIcons/material-blue.png",
  },
  {
    name: "Performance",
    href: "/dashboard/performance",
    icon: "/img/dashboard/sidebarIcons/performance.png",
    activeIcon: "/img/dashboard/sidebarIcons/performance-blue.png",
  },
  {
    name: "Leaderboard",
    href: "/dashboard/leaderboard",
    icon: "/img/dashboard/sidebarIcons/leadersboard.png",
    activeIcon: "/img/dashboard/sidebarIcons/leadersboard-blue.png",
  },
  {
    name: "Friends",
    href: "/dashboard/friend",
    icon: "/img/dashboard/sidebarIcons/friends.png",
    activeIcon: "/img/dashboard/sidebarIcons/friends-blue.png",
  },
];

const SideBar = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-76 h-full bg-gray-100 p-4">
      {/* LOGO */}
      <div className="mb-8">
        <Image
          src={NAV_CONSTANT.LOGOS.dark}
          alt="ByteLMS Logo"
          width={119}
          height={52}
          className="w-24"
        />
      </div>

      {/* NAV */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
    relative
    group
    flex items-center gap-4
    pl-6 pr-3 py-2
    rounded-md
    transition
    ${isActive ? "text-[#0A0DCC]" : "text-gray-600"}
  `}
            >
              {/* ACTIVE LINE — EXTREME LEFT */}
              <span
                className={`
      absolute
      -left-4 top-1/2 -translate-y-1/2
      h-8 w-1 rounded-full
      transition
      ${isActive ? "bg-[#0A0DCC]" : "bg-transparent"}
    `}
              />

              {/* ICON */}
              <div className="relative w-5 h-5 -ml-6">
                {/* DEFAULT ICON */}
                <Image
                  src={item.icon}
                  alt={item.name}
                  fill
                  className={`
        transition-opacity
        ${isActive ? "opacity-0" : "opacity-100  group-hover:opacity-0"}
      `}
                />

                {/* ACTIVE / HOVER ICON */}
                <Image
                  src={item.activeIcon}
                  alt={`${item.name} active`}
                  fill
                  className={`
        transition-opacity
        ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
      `}
                />
              </div>

              {/* TEXT */}
              <span
                className={`
      text-sm font-medium transition
      ${isActive ? "text-[#0A0DCC]" : "group-hover:text-[#0A0DCC]"}
    `}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default SideBar;
