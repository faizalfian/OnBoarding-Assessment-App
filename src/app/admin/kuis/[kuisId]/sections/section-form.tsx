"use client";

import { useActionState } from "react";
import {
  createSectionAction,
  updateSectionAction,
  type QuizActionState,
} from "@/actions/quiz";
import { tipeSectionValues, modeKoreksiValues } from "@/lib/validation/quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  section?: {
    id: number;
    judul: string;
    urutan: number;
    tipeSection: string;
    modeKoreksi: string;
    durasiMenit: number | null;
  };
};

export function SectionForm({ kuisId, section }: Props) {
  const action = section ? updateSectionAction : createSectionAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{section ? "Edit section" : "New section"}</CardTitle>
        <CardDescription>
          Controls the UI/scoring behavior for the questions inside it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="kuisId" value={kuisId} />
          {section && <input type="hidden" name="id" value={section.id} />}

          <div className="flex flex-col gap-2">
            <Label htmlFor="judul">Title</Label>
            <Input id="judul" name="judul" defaultValue={section?.judul} required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="urutan">Order (urutan)</Label>
            <Input
              id="urutan"
              name="urutan"
              type="number"
              min={0}
              defaultValue={section?.urutan ?? 0}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tipeSection">Section type</Label>
            <Select name="tipeSection" defaultValue={section?.tipeSection} required>
              <SelectTrigger id="tipeSection" className="w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {tipeSectionValues.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="modeKoreksi">Grading mode</Label>
            <Select name="modeKoreksi" defaultValue={section?.modeKoreksi ?? "otomatis"} required>
              <SelectTrigger id="modeKoreksi" className="w-full">
                <SelectValue placeholder="Select grading mode" />
              </SelectTrigger>
              <SelectContent>
                {modeKoreksiValues.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="durasiMenit">Duration (minutes, optional)</Label>
            <Input
              id="durasiMenit"
              name="durasiMenit"
              type="number"
              min={1}
              defaultValue={section?.durasiMenit ?? ""}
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
