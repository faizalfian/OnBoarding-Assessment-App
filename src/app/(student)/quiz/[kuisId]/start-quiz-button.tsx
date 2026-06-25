"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function StartQuizButton({
  sectionId,
  isFreshStart,
}: {
  sectionId: number;
  isFreshStart: boolean;
}) {
  const router = useRouter();

  if (!isFreshStart) {
    return (
      <Link href={`/quiz/section/${sectionId}`} className={buttonVariants()}>
        Lanjutkan
      </Link>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger className={buttonVariants()}>Mulai Kuis</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Mulai kuis sekarang?</AlertDialogTitle>
          <AlertDialogDescription>
            Setelah dimulai, timer section pertama akan langsung berjalan. Pastikan kamu siap
            sebelum melanjutkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={() => router.push(`/quiz/section/${sectionId}`)}>
            Mulai
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
