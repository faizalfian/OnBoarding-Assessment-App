"use client";

import { useActionState } from "react";
import { completeOnboardingAction, type OnboardingActionState } from "@/actions/profile";
import { agamaOptions } from "@/lib/validation/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: OnboardingActionState = {};

function uppercaseOnInput(e: React.FormEvent<HTMLInputElement>) {
  e.currentTarget.value = e.currentTarget.value.toUpperCase();
}

export function OnboardingForm() {
  const [state, action, pending] = useActionState(completeOnboardingAction, initialState);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Lengkapi profil Anda</CardTitle>
        <CardDescription>
          Kami memerlukan beberapa detail sebelum Anda dapat memulai asesmen.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="namaLengkap">Nama lengkap</Label>
            <Input
              id="namaLengkap"
              name="namaLengkap"
              required
              className="uppercase"
              onInput={uppercaseOnInput}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="agama">Agama</Label>
            <NativeSelect
              id="agama"
              name="agama"
              required
              defaultValue=""
              className="w-full"
            >
              <NativeSelectOption value="" disabled>
                Pilih agama
              </NativeSelectOption>
              {agamaOptions.map((option) => (
                <NativeSelectOption key={option} value={option}>
                  {option}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="kecamatan">Kecamatan</Label>
            <Input
              id="kecamatan"
              name="kecamatan"
              required
              className="uppercase"
              onInput={uppercaseOnInput}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="transportasi">Transportasi</Label>
            <Input
              id="transportasi"
              name="transportasi"
              required
              className="uppercase"
              onInput={uppercaseOnInput}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="preferensiKarir">Preferensi karir</Label>
            <Input
              id="preferensiKarir"
              name="preferensiKarir"
              required
              className="uppercase"
              onInput={uppercaseOnInput}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Apakah Anda memiliki laptop?</Label>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="laptop-yes"
                  name="punyaLaptop"
                  value="yes"
                  defaultChecked
                  className="size-4"
                />
                <Label htmlFor="laptop-yes">Ya</Label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="laptop-no"
                  name="punyaLaptop"
                  value="no"
                  className="size-4"
                />
                <Label htmlFor="laptop-no">Tidak</Label>
              </div>
            </div>
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Menyimpan..." : "Lanjutkan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
