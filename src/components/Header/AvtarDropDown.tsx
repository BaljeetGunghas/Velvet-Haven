"use client";

import React, { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import Link from "next/link";
import { useHandleLogout } from "../../Hooks/handleLogout";
import { User, CalendarDays, Heart, LayoutDashboard, LogOut, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { href: "/Auth/myprofile", label: "View Profile",   icon: User,            hostOnly: false },
  { href: "/my-bookings",    label: "My Bookings",    icon: CalendarDays,    hostOnly: false },
  { href: "/my-shortlist",   label: "My Shortlist",   icon: Heart,           hostOnly: false },
  { href: "/Admin/dashboard",label: "Dashboard",      icon: LayoutDashboard, hostOnly: true  },
];

const AvatarDropdown = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { userDetails } = useSelector((state: RootState) => state.userProfile);
  const handleLogout = useHandleLogout();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const userRole = user?.userRole?.toLowerCase() || "user";
  const isHost = userRole === "host" || userRole === "admin";

  const initials = user?.name
    ? user.name.split(" ").map((w: string) => w[0].toUpperCase()).join("")
    : "GU";

  const avatarSrc = `${process.env.NEXT_PUBLIC_IMAGE_URL}/${
    userDetails?.profile_picture || user?.profile_picture || ""
  }`;

  // Close on outside click / touch
  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Avatar button — click/tap to toggle */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-10 h-10 rounded-full ring-2 ring-transparent hover:ring-[#C9A66B]/50 focus:ring-[#C9A66B]/50 transition-all duration-200 cursor-pointer overflow-hidden flex items-center justify-center flex-shrink-0"
        aria-label="Open user menu"
      >
        <Avatar className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
          <AvatarImage src={avatarSrc} alt="Avatar" className="w-full h-full rounded-full object-cover" />
          <AvatarFallback className="w-10 h-10 rounded-full bg-[#103F36] text-white text-sm font-semibold flex items-center justify-center">
            {initials}
          </AvatarFallback>
        </Avatar>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full pt-2 w-56 z-50"
          >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden">

              {/* User info header */}
              <div className="px-4 py-3.5 border-b border-gray-100 dark:border-slate-700 bg-gradient-to-br from-[#103F36]/5 to-[#C9A66B]/5">
                <div className="flex items-center gap-3">
                  <Avatar className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                    <AvatarImage src={avatarSrc} alt="Avatar" className="w-9 h-9 rounded-full object-cover" />
                    <AvatarFallback className="w-9 h-9 rounded-full bg-[#103F36] text-white text-xs font-semibold flex items-center justify-center">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate capitalize">
                      {user?.name || "Guest"}
                    </p>
                    <p className="text-xs text-[#C9A66B] capitalize">{userRole}</p>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <ul className="py-1.5">
                {menuItems
                  .filter(item => !item.hostOnly || isHost)
                  .map(({ href, label, icon: Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-[#103F36]/5 dark:hover:bg-white/5 hover:text-[#103F36] dark:hover:text-white group transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#C9A66B] flex-shrink-0" />
                        <span className="flex-1">{label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600 group-hover:text-[#C9A66B] transition-colors" />
                      </Link>
                    </li>
                  ))}
              </ul>

              {/* Logout */}
              <div className="border-t border-gray-100 dark:border-slate-700 p-1.5">
                <button
                  onClick={() => { setIsOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors"
                >
                  <LogOut className="w-4 h-4 flex-shrink-0" />
                  <span>Logout</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AvatarDropdown;
