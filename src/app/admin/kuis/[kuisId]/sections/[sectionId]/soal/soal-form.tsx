"use client";

import { useActionState } from "react";
import { createSoalAction, updateSoalAction, type QuizActionState } from "@/actions/quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: QuizActionState = {};

type Props = {
  kuisId: number;
  sectionId: number;
  soal?: {
    id: number;
    urutan: number;
    pertanyaan: string;
    opsiJawaban: unknown;
    kunciJawaban: string | null;
    bobotSkor: string;
  };
};

export function SoalForm({ kuisId, sectionId, soal }: Props) {
  const action = soal ? updateSoalAction : createSoalAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  const opsiJawabanText = Array.isArray(soal?.opsiJawaban) ? soal.opsiJawaban.join("\n") : "";

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{soal ? "Edit question" : "New question"}</CardTitle>
        <CardDescription>
          Leave options blank for essai/tugas_fisik questions, which don&apos;t use them.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="kuisId" value={kuisId} />
          <input type="hidden" name="sectionId" value={sectionId} />
          {soal && <input type="hidden" name="id" value={soal.id} />}

          <div className="flex flex-col gap-2">
            <Label htmlFor="urutan">Order (urutan)</Label>
            <Input
              id="urutan"
              name="urutan"
              type="number"
              min={0}
              defaultValue={soal?.urutan ?? 0}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="pertanyaan">Question text</Label>
            <Textarea
              id="pertanyaan"
              name="pertanyaan"
              defaultValue={soal?.pertanyaan}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="opsiJawaban">Options (one per line, optional)</Label>
            <Textarea
              id="opsiJawaban"
              name="opsiJawaban"
              defaultValue={opsiJawabanText}
              placeholder={"Option A\nOption B\nOption C"}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="kunciJawaban">Answer key (optional, for auto-graded pilgan)</Label>
            <Input
              id="kunciJawaban"
              name="kunciJawaban"
              defaultValue={soal?.kunciJawaban ?? ""}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="bobotSkor">Score weight</Label>
            <Input
              id="bobotSkor"
              name="bobotSkor"
              type="number"
              step="0.5"
              min={0}
              defaultValue={soal?.bobotSkor ?? "1"}
            />
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
