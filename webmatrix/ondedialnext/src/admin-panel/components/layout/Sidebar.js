// components/Sidebar.js
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  FolderOpen,
  FileImage,
  Megaphone,
  Settings,
  User,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);

  const menuItems = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/posts", icon: FileText, label: "Posts" },
    {
      label: "Blog Management",
      icon: BookOpen,
      children: [
        { to: "/admin/categories", label: "Categories", icon: FolderOpen },
        { to: "/admin/sub-category", label: "Sub-Categories", icon: FolderOpen },
        { to: "/admin/blogs", label: "Blogs", icon: BookOpen },
      ],
    },
    { to: "/admin/pages", icon: FileImage, label: "Pages" },
    { to: "/admin/ads", icon: Megaphone, label: "Ads" },
    { to: "/admin/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white shadow-lg">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Admin Panel</h2>
            <p className="text-sm text-gray-400">Content Management</p>
          </div>
        </div>
      </div>

      {/* Sidebar Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.to;

            if (item.children) {
              return (
                <li key={item.label}>
                  <button
                    onClick={() => setOpenMenu(!openMenu)}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openMenu ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openMenu && (
                    <ul className="pl-10 mt-2 space-y-2">
                      {item.children.map((sub) => {
                        const isSubActive = pathname === sub.to;
                        return (
                          <li key={sub.to}>
                            <Link
                              href={sub.to}
                              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
                                isSubActive
                                  ? "bg-blue-600 text-white shadow-md"
                                  : "text-gray-400 hover:text-white hover:bg-gray-800"
                              }`}
                            >
                              <sub.icon className="w-4 h-4" />
                              <span className="text-sm">{sub.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.to}>
                <Link
                  href={item.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-gray-800 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
