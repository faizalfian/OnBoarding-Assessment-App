"use client";

import { useActionState } from "react";
import { createKuisAction, updateKuisAction, type QuizActionState } from "@/actions/quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: QuizActionState = {};

type Props = {
  kuis?: { id: number; judul: string; deskripsi: string | null; isActive: boolean };
};

export function KuisForm({ kuis }: Props) {
  const action = kuis ? updateKuisAction : createKuisAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{kuis ? "Edit kuis" : "New kuis"}</CardTitle>
        <CardDescription>Quiz container that groups sections together.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          {kuis && <input type="hidden" name="id" value={kuis.id} />}

          <div className="flex flex-col gap-2">
            <Label htmlFor="judul">Title</Label>
            <Input id="judul" name="judul" defaultValue={kuis?.judul} required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="deskripsi">Description</Label>
            <Textarea id="deskripsi" name="deskripsi" defaultValue={kuis?.deskripsi ?? ""} />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Active</Label>
            <RadioGroup
              name="isActive"
              defaultValue={kuis ? (kuis.isActive ? "yes" : "no") : "yes"}
              className="flex gap-6"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="yes" id="active-yes" />
                <Label htmlFor="active-yes">Yes</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="no" id="active-no" />
                <Label htmlFor="active-no">No</Label>
              </div>
            </RadioGroup>
            <p className="text-xs text-muted-foreground">
              Setting this kuis active will deactivate any other active kuis.
            </p>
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
