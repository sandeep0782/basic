"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    Home,
    Film,
    Video,
    Music,
    Clock,
    List,
    ThumbsUp,
    Settings,
    HelpCircle,
    LayoutDashboard,
    Package,
    Database,
    Menu,
    X,
    Palette,
    Sun,
    Tag,
    Flag,
    Megaphone,
    BookAudio,
    ChevronRight,
    ChevronLeft,
} from "lucide-react";

// Sidebar Component
type SidebarProps = {
    isOpen: boolean;
    toggleSidebar: () => void;
};

const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: "Dashboard", href: "/admin/dashboard" },
    { icon: <Flag className="w-5 h-5" />, label: "Videos", href: "/videos" },
    { icon: <Sun className="w-5 h-5" />, label: "Season", href: "/admin/season" },
    { icon: <Tag className="w-5 h-5" />, label: "Brands", href: "/admin/brands" },
    { icon: <Film className="w-5 h-5" />, label: "Categories", href: "/admin/category" },
    { icon: <Palette className="w-5 h-5" />, label: "Colors", href: "/admin/colors" },
    { icon: <Music className="w-5 h-5" />, label: "Article Type", href: "/admin/articleType" },
    { icon: <BookAudio className="w-5 h-5" />, label: "Listing", href: "/admin/listing" },
    { icon: <Package className="w-5 h-5" />, label: "Products", href: "/admin/product" },
    { icon: <Package className="w-5 h-5" />, label: "Pending Approvals", href: "/admin/product" },
    { icon: <Database className="w-5 h-5" />, label: "Import", href: "/admin/import" },
];

const libraryItems = [
    { icon: <List className="w-5 h-5" />, label: "Orders", href: "/admin/orders" },
    { icon: <Clock className="w-5 h-5" />, label: "Payment", href: "/admin/payment" },
    { icon: <Video className="w-5 h-5" />, label: "Review", href: "/admin/review" },
    { icon: <Clock className="w-5 h-5" />, label: "Watch Later", href: "/admin/watch-later" },
    { icon: <ThumbsUp className="w-5 h-5" />, label: "Liked Videos", href: "/admin/liked" },
];

const bottomItems = [
    { icon: <Megaphone className="w-5 h-5" />, label: "Advertise", href: "/admin/advertise" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings", href: "/admin/settings" },
    { icon: <HelpCircle className="w-5 h-5" />, label: "Help", href: "/admin/help" },
];

const Sidebar = ({ isOpen, toggleSidebar }: SidebarProps) => {
    return (
        <aside
            className={`bg-white border-r h-screen flex flex-col transition-[width] duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-14 overflow-hidden"}`}
        >
            {/* Header */}
            <div className="flex items-center h-16 border-b px-2 transition-all duration-300 ease-in-out">
                <img
                    src="/images/logo.png"
                    alt="Logo"
                    className={`h-10 w-50 transition-all duration-300 ease-in-out ${isOpen ? "block mr-2" : "hidden"
                        }`}
                />
                <span
                    className={`whitespace-nowrap font-bold text-lg transition-all duration-300 ease-in-out 
            ${isOpen ? "opacity-100 max-w-full" : "opacity-0 max-w-0 overflow-hidden"}`}
                    style={{ transitionProperty: "opacity, max-width" }}
                >
                </span>
                <button onClick={toggleSidebar} className="ml-auto p-1 rounded hover:bg-gray-200 transition">
                    {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
            </div>

            {/* Menu */}
            <nav className="flex-1 overflow-y-auto space-y-6 mt-2 px-2">
                {/* Top Menu */}
                <div className="space-y-1">
                    {menuItems.map(({ icon, label, href }, idx) => (
                        <Link
                            key={idx}
                            href={href}
                            className="flex items-center p-2 rounded hover:bg-gray-100 transition"
                        >
                            <div className="w-6 flex-shrink-0 flex justify-center">{icon}</div>
                            <span
                                className={`inline-block whitespace-nowrap transition-all duration-300 ease-in-out
                  ${isOpen ? "opacity-100 max-w-full ml-3" : "opacity-0 max-w-0 overflow-hidden ml-0"}`}
                                style={{ transitionProperty: "opacity, max-width, margin-left" }}
                            >
                                {label}
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Library Menu */}
                <div className="space-y-1 border-t pt-3">
                    {libraryItems.map(({ icon, label, href }, idx) => (
                        <Link
                            key={idx}
                            href={href}
                            className="flex items-center p-2 rounded hover:bg-gray-100 transition"
                        >
                            <div className="w-6 flex-shrink-0 flex justify-center">{icon}</div>
                            <span
                                className={`inline-block whitespace-nowrap transition-all duration-300 ease-in-out
                  ${isOpen ? "opacity-100 max-w-full ml-3" : "opacity-0 max-w-0 overflow-hidden ml-0"}`}
                                style={{ transitionProperty: "opacity, max-width, margin-left" }}
                            >
                                {label}
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Bottom Menu */}
                <div className="space-y-1 border-t pt-3">
                    {bottomItems.map(({ icon, label, href }, idx) => (
                        <Link
                            key={idx}
                            href={href}
                            className="flex items-center p-2 rounded hover:bg-gray-100 transition"
                        >
                            <div className="w-6 flex-shrink-0 flex justify-center">{icon}</div>
                            <span
                                className={`inline-block whitespace-nowrap transition-all duration-300 ease-in-out
                  ${isOpen ? "opacity-100 max-w-full ml-3" : "opacity-0 max-w-0 overflow-hidden ml-0"}`}
                                style={{ transitionProperty: "opacity, max-width, margin-left" }}
                            >
                                {label}
                            </span>
                        </Link>
                    ))}
                </div>
            </nav>
        </aside>
    );
};

// Parent Layout Component
const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(true);
    useEffect(() => {
        const handleResize = () => {
            setIsOpen(window.innerWidth >= 1024); // lg breakpoint
        };

        handleResize(); // run once on mount
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleSidebar = () => setIsOpen(prev => !prev);

    return (
        <div className="flex">
            <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
            <main className="flex-1 ">{children}</main>
        </div>
    );
};

export default Sidebar;