"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bell, UserCircle, Settings, LogOut, User } from "lucide-react";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
            <h1 className="text-lg font-semibold text-gray-800">
                Admin Dashboard
            </h1>

            <div className="flex items-center gap-6 relative">
                {/* Notification */}
                <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Profile Dropdown */}
                <div
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                >
                    <button
                        onClick={() => setOpen((prev) => !prev)}
                        className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 transition"
                    >
                        <UserCircle className="w-8 h-8 text-gray-600" />
                        <span className="hidden sm:block text-sm font-medium text-gray-700">
                            Admin
                        </span>
                    </button>

                    {/* Dropdown Menu */}
                    <div
                        className={`absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg transition-all duration-200 ${open
                                ? "opacity-100 visible translate-y-0"
                                : "opacity-0 invisible -translate-y-2"
                            }`}
                    >
                        <ul className="py-2 text-sm text-gray-700">
                            <li className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                <User className="w-4 h-4" />
                                Profile
                            </li>
                            <li className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                <Settings className="w-4 h-4" />
                                Settings
                            </li>
                            <li className="flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600 cursor-pointer">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;