import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { KuisForm } from "../kuis-form";

export default async function NewKuisPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <KuisForm />
    </div>
  );
}
