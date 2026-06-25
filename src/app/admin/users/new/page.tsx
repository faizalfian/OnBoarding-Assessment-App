import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { UserForm } from "../user-form";

export default async function NewUserPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <UserForm />
    </div>
  );
}
