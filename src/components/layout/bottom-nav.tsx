"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth.actions";
import { Layout, User, LogOut } from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Boards", icon: Layout },
  { href: "/dashboard/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden
                 border-t border-gray-100 bg-white"
      aria-label="Bottom navigation"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-1 flex-col items-center justify-center gap-1
                        min-h-[64px] text-[10px] font-black uppercase tracking-widest transition-colors
                        ${active ? "text-primary" : "text-gray-400 hover:text-gray-700"}`}
            aria-current={active ? "page" : undefined}
          >
            <item.icon className="h-6 w-6" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}

      {/* Logout action */}
      <button
        onClick={() => logout()}
        className="flex flex-1 flex-col items-center justify-center gap-1
                   min-h-[64px] text-[10px] font-black uppercase tracking-widest text-gray-400
                   hover:text-red-600 transition-colors"
        aria-label="Sign out"
      >
        <LogOut className="h-6 w-6" aria-hidden="true" />
        <span>Sign out</span>
      </button>
    </nav>
  );
}
