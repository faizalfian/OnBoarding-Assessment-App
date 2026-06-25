import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth/session";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <p className="text-muted-foreground">CSV export arrives in a later phase.</p>
      <nav className="mt-4 flex gap-4">
        <Link href="/admin/kuis" className="text-primary underline-offset-4 hover:underline">
          Quiz builder
        </Link>
        <Link href="/admin/grading" className="text-primary underline-offset-4 hover:underline">
          Manual grading
        </Link>
      </nav>
    </div>
  );
}
