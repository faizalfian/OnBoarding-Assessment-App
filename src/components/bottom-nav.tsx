"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/actions/auth";
import { ADMIN_NAV_ITEMS } from "@/components/admin/admin-nav-items";

const STUDENT_NAV_ITEMS = [{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }];

const NAV_ITEMS_BY_VARIANT = {
  student: STUDENT_NAV_ITEMS,
  admin: ADMIN_NAV_ITEMS,
};

export function BottomNav({ variant }: { variant: "student" | "admin" }) {
  const pathname = usePathname();
  const items = NAV_ITEMS_BY_VARIANT[variant];

  if (pathname.startsWith("/quiz/section")) {
    return null;
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-stretch border-t border-border bg-background md:hidden">
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium",
              active ? "text-foreground" : "text-muted-foreground"
            )}
          >
            <Icon className="size-5" />
            {item.label}
          </Link>
        );
      })}
      <form action={logoutAction} className="flex flex-1">
        <button
          type="submit"
          className="flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground"
        >
          <LogOut className="size-5" />
          Keluar
        </button>
      </form>
    </nav>
  );
}
