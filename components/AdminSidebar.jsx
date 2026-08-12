"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiBox,
  FiShoppingBag,
  FiUsers,
  FiSettings,
  FiMenu,
  FiX,
  FiLogOut,
} from "react-icons/fi";
import { useState } from "react";
import { BsCollectionFill } from "react-icons/bs";
import { MdCategory } from "react-icons/md";
import { IoCreate } from "react-icons/io5";
import { FaVideo } from "react-icons/fa";
import { RiCoupon3Fill } from "react-icons/ri";

const menuItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: FiHome,
  },
  {
    name: "Collections",
    href: "/admin/collections",
    icon: BsCollectionFill,
  },
  {
    name: "Category",
    href: "/admin/category",
    icon: MdCategory,
  },
  {
    name: "Create Product",
    href: "/admin/createproduct",
    icon: IoCreate,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: FiBox,
  },
  {
    name: "Orders",
    href: "/admin/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Videos",
    href: "/admin/videos",
    icon: FaVideo,
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: FiUsers,
  },
  {
    name: "Coupons",
    href: "/admin/coupon",
    icon: RiCoupon3Fill,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: FiSettings,
  },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl bg-black p-3 text-white shadow-lg lg:hidden"
      >
        <FiMenu size={22} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`  flex h-screen w-72 flex-col bg-[#0f0f0f] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-wide">Admin Panel</h1>
            <p className="text-xs text-gray-400">Manage your store</p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* User Card */}
        <div className="shrink-0 px-5 py-6">
          <div className="rounded-2xl bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-bold text-black">
                A
              </div>

              <div>
                <h2 className="text-sm font-semibold">Admin User</h2>
                <p className="text-xs text-gray-400">admin@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-hidden">
          <nav className="h-full overflow-y-auto px-4 pb-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
            <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-white text-black shadow-lg"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={20} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Logout */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10">
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}