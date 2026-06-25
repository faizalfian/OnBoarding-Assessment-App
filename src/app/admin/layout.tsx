import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth/session";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { BottomNav } from "@/components/bottom-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  const cookieStore = await cookies();
  const defaultCollapsed = cookieStore.get("admin_sidebar_collapsed")?.value === "true";

  return (
    <div className="flex min-h-screen w-full">
      <AdminSidebar defaultCollapsed={defaultCollapsed} username={session.username} />
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-end border-b border-border px-4">
          <ThemeToggle />
        </header>
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
      </div>
      <BottomNav variant="admin" />
    </div>
  );
}
