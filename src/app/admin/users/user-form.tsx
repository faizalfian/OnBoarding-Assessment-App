"use client";

import { useActionState } from "react";
import { createUserAction, updateUserAction, type UserActionState } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: UserActionState = {};

type Props = {
  user?: { id: number; username: string; namaLengkap: string | null };
};

export function UserForm({ user }: Props) {
  const action = user ? updateUserAction : createUserAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{user ? "Edit pengguna" : "Pengguna baru"}</CardTitle>
        <CardDescription>Akun siswa yang digunakan untuk masuk ke asesmen.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          {user && <input type="hidden" name="id" value={user.id} />}

          <div className="flex flex-col gap-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" name="username" defaultValue={user?.username} required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="namaLengkap">Nama lengkap</Label>
            <Input
              id="namaLengkap"
              name="namaLengkap"
              defaultValue={user?.namaLengkap ?? ""}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">
              {user ? "Password baru (kosongkan untuk tetap sama)" : "Password"}
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              required={!user}
            />
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending}>
            {pending ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
