import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/bottom-nav";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="hidden h-14 shrink-0 items-center justify-end border-b border-border px-4 md:flex">
        <form action={logoutAction}>
          <Button type="submit" variant="outline" size="sm">
            Keluar
          </Button>
        </form>
      </header>
      <main className="flex flex-1 flex-col pb-16 md:pb-0">{children}</main>
      <BottomNav variant="student" />
    </div>
  );
}
