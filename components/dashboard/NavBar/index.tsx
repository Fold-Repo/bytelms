"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Bars3BottomLeftIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { FiSearch } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa6";
import { HiOutlineLogout } from "react-icons/hi";

import ProfileImage from "../../../public/img/dashboard/home/Profile-Image.png";
import FireIcon from "../../../public/img/dashboard/home/Fire-Icon.png";
import Element from "../../../public/img/dashboard/home/elements.png";
import NotificationIcon from "../../../public/img/dashboard/home/Notification-Icon.png";
import Award from "../../../public/img/dashboard/home/Award.png";

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";

/* ================= TYPES ================= */
type NotificationItem = {
  id: number;
  title: string;
  message: string;
  time: string;
  unread: boolean;
};

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 1,
      title: "New Exams",
      message: "New practice exams have been added to your dashboard.",
      time: "2 hrs ago",
      unread: true,
    },
    {
      id: 2,
      title: "Streak warning",
      message: "practice today to keep your streak.",
      time: "5 hrs ago",
      unread: true,
    },
    {
      id: 3,
      title: "New Material",
      message: "A new study material has been uploaded.",
      time: "Yesterday",
      unread: false,
    },
    {
      id: 4,
      title: "Leaderboard Update",
      message: "You moved up 3 places on the leaderboard.",
      time: "2 days ago",
      unread: false,
    },
    {
      id: 5,
      title: "Friend Request",
      message: "John Doe sent you a friend request.",
      time: "3 days ago",
      unread: true,
    },
  ]);

  const hasUnread = notifications.some((n) => n.unread);

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  return (
    <header className="w-full border-b border-gray-100 bg-white px-4 md:px-6 py-3">
      <nav className="flex items-center justify-between">
        {/* ================= SEARCH ================= */}
        <div className="flex items-center h-10 w-full max-w-[18rem] sm:max-w-88 rounded-lg bg-gray-100 px-3">
          <FiSearch size={16} className="text-gray-500 mr-2" />
          <input
            type="search"
            placeholder="Search..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* ================= DESKTOP RIGHT ================= */}
        <div className="hidden xl:flex items-center gap-4">
          {/* UPGRADE */}
          <Button className="relative px-5 py-3 rounded-lg text-sm font-semibold text-white bg-[#4D4FE1] border-2 border-yellow-400">
            <span className="absolute -top-1 -right-1 bg-yellow-400 px-2 py-0.5 text-[10px] text-black rounded">
              25% OFF
            </span>
            Upgrade
          </Button>

          <span className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-1 text-sm">
            <Image src={FireIcon} alt="fire" className="w-5 h-5" />
            <span>1</span>
          </div>

          <span className="h-6 w-px bg-gray-300" />

          <div className="flex items-center gap-1 text-sm">
            <Image src={Element} alt="element" className="w-5 h-5" />
            <span>50</span>
          </div>

          <span className="h-6 w-px bg-gray-300" />

          {/* ================= NOTIFICATIONS ================= */}
          <Dropdown placement="bottom-end" offset={16}>
            <DropdownTrigger>
              <div className="relative cursor-pointer">
                <Image
                  src={NotificationIcon}
                  alt="notification"
                  className="w-5 h-5"
                />
                {hasUnread && (
                  <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-blue-600" />
                )}
              </div>
            </DropdownTrigger>

            <DropdownMenu className="w-[360px]" closeOnSelect={false}>
              <DropdownItem
                key="notification-header"
                isReadOnly
                className="mb-2"
              >
                <h2 className="text-lg font-normal font-sans text-neutral-500">
                  NOTIFICATION
                </h2>
              </DropdownItem>

              {
                notifications.map((item) => (
                  <DropdownItem
                    key={item.id}
                    onClick={() => markAsRead(item.id)}
                  >
                    <div
                      className={`
                    flex gap-3 rounded-lg p-3
                    ${item.unread ? "bg-gray-100" : "bg-transparent"}
                  `}
                    >
                      {/* BLUE TICK */}
                      {item.unread && (
                        <span className="mt-1 h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                      )}

                      {/* CONTENT */}
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-semibold font-sans text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-neutral-500">
                          {item.message}
                        </p>
                        <span className="text-[10px] text-gray-400">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </DropdownItem>
                )) as never
              }
            </DropdownMenu>
          </Dropdown>

          {/* ================= PROFILE ================= */}
          <Dropdown placement="bottom-end" offset={16}>
            <DropdownTrigger>
              <Image
                src={ProfileImage}
                alt="profile"
                className="w-8 h-8 rounded-full cursor-pointer"
              />
            </DropdownTrigger>

            <DropdownMenu className="w-[300px] p-3">
              <DropdownItem key="profile-header" isReadOnly className="mb-2">
                <div className="flex items-center gap-3">
                  <Image
                    src={ProfileImage}
                    alt="profile"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h2 className="text-sm font-semibold">Olutoye Aboaba</h2>
                    <p className="text-xs text-gray-500">
                      aboabaolutoye@gmail.com
                    </p>
                  </div>
                </div>
              </DropdownItem>

              <DropdownItem key="profile">
                <div className="flex items-center gap-3 text-sm">
                  <FaRegUser /> Profile
                </div>
              </DropdownItem>

              <DropdownItem key="premium">
                <div className="flex items-center gap-3 text-sm text-blue-600">
                  <Image src={Award} alt="award" className="w-4 h-4" />
                  Get Premium
                </div>
              </DropdownItem>

              <DropdownItem key="signout">
                <div className="flex items-center gap-3 text-sm text-red-600">
                  <HiOutlineLogout /> Sign Out
                </div>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden p-2 rounded-md hover:bg-gray-100"
        >
          {open ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3BottomLeftIcon className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <div className="p-4 space-y-4">
            {/* UPGRADE */}
            <Button className="w-full relative px-5 py-3 rounded-lg text-sm font-semibold text-white bg-[#4D4FE1] border-2 border-yellow-400">
              <span className="absolute -top-1 -right-1 bg-yellow-400 px-2 py-0.5 text-[10px] text-black rounded">
                25% OFF
              </span>
              Upgrade
            </Button>

            {/* STATS */}
            <div className="flex justify-around py-4 border-y border-gray-100">
              <div className="flex items-center gap-1 text-sm">
                <Image src={FireIcon} alt="fire" className="w-5 h-5" />
                <span>1</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Image src={Element} alt="element" className="w-5 h-5" />
                <span>50</span>
              </div>
            </div>

            {/* NOTIFICATIONS & PROFILE */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Image
                  src={NotificationIcon}
                  alt="notification"
                  className="w-5 h-5"
                />
                <span>Notifications</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <FaRegUser /> Profile
              </div>
              <div className="flex items-center gap-3 text-sm text-blue-600">
                <Image src={Award} alt="award" className="w-4 h-4" />
                Get Premium
              </div>
              <div className="flex items-center gap-3 text-sm text-red-600">
                <HiOutlineLogout /> Sign Out
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
