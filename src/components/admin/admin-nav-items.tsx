import { ClipboardCheck, LayoutDashboard, ListChecks, Users } from "lucide-react";

export const ADMIN_NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/kuis", label: "Pembuat kuis", icon: ListChecks },
  { href: "/admin/grading", label: "Penilaian manual", icon: ClipboardCheck },
  { href: "/admin/users", label: "Manajemen pengguna", icon: Users },
];
