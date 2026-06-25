"use client";

import { useActionState } from "react";
import { submitManualGradeAction, type GradingActionState } from "@/actions/grading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const initialState: GradingActionState = {};

type AnswerContent =
  | { kind: "essai"; text: string }
  | { kind: "opsi_beralasan"; pilihan: string; alasan: string };

type Props = {
  jawabanId: number;
  siswaId: number;
  pertanyaan: string;
  answer: AnswerContent;
  existingGrade?: { skorManual: number | null; labelOrientasi: string | null; catatan: string | null };
};

export function GradeForm({ jawabanId, siswaId, pertanyaan, answer, existingGrade }: Props) {
  const [state, formAction, pending] = useActionState(submitManualGradeAction, initialState);

  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <p className="font-medium">{pertanyaan}</p>

        {answer.kind === "essai" ? (
          <p className="rounded bg-muted p-3 text-sm whitespace-pre-wrap">{answer.text}</p>
        ) : (
          <div className="rounded bg-muted p-3 text-sm">
            <p>
              <span className="font-medium">Pilihan:</span> {answer.pilihan}
            </p>
            <p>
              <span className="font-medium">Alasan:</span> {answer.alasan}
            </p>
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-3">
          <input type="hidden" name="jawabanId" value={jawabanId} />
          <input type="hidden" name="siswaId" value={siswaId} />

          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor={`score-${jawabanId}`}>Skor (1-4)</Label>
              <Select
                name="skorManual"
                defaultValue={existingGrade?.skorManual ? String(existingGrade.skorManual) : undefined}
              >
                <SelectTrigger id={`score-${jawabanId}`} className="w-full">
                  <SelectValue placeholder="Pilih skor" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor={`label-${jawabanId}`}>Label orientasi</Label>
              <Input
                id={`label-${jawabanId}`}
                name="labelOrientasi"
                defaultValue={existingGrade?.labelOrientasi ?? ""}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={`note-${jawabanId}`}>Catatan (opsional)</Label>
            <Textarea
              id={`note-${jawabanId}`}
              name="catatan"
              defaultValue={existingGrade?.catatan ?? ""}
              rows={2}
            />
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending} className="self-start">
            {pending ? "Menyimpan..." : existingGrade ? "Perbarui nilai" : "Simpan nilai"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
