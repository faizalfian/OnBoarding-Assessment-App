"use client";

import { useActionState } from "react";
import { completeOnboardingAction, type OnboardingActionState } from "@/actions/profile";
import { agamaOptions, transportasiOptions } from "@/lib/validation/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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

const initialState: OnboardingActionState = {};

export function OnboardingForm() {
  const [state, action, pending] = useActionState(completeOnboardingAction, initialState);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Complete your profile</CardTitle>
        <CardDescription>
          We need a few details before you can start your assessment.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="namaLengkap">Full name</Label>
            <Input id="namaLengkap" name="namaLengkap" required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="agama">Religion</Label>
            <Select name="agama" required>
              <SelectTrigger id="agama" className="w-full">
                <SelectValue placeholder="Select religion" />
              </SelectTrigger>
              <SelectContent>
                {agamaOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="kecamatan">Sub-district (Kecamatan)</Label>
            <Input id="kecamatan" name="kecamatan" required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="transportasi">Transportation</Label>
            <Select name="transportasi" required>
              <SelectTrigger id="transportasi" className="w-full">
                <SelectValue placeholder="Select transportation" />
              </SelectTrigger>
              <SelectContent>
                {transportasiOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="preferensiKarir">Career preference</Label>
            <Input id="preferensiKarir" name="preferensiKarir" required />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Do you own a laptop?</Label>
            <RadioGroup name="punyaLaptop" defaultValue="yes" className="flex gap-6">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="yes" id="laptop-yes" />
                <Label htmlFor="laptop-yes">Yes</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="no" id="laptop-no" />
                <Label htmlFor="laptop-no">No</Label>
              </div>
            </RadioGroup>
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Saving..." : "Continue"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
