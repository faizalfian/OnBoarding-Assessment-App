"use client";

import { useActionState } from "react";
import { importUsersAction, type ImportActionState } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const initialState: ImportActionState = {};

export function ImportForm() {
  const [state, formAction, pending] = useActionState(importUsersAction, initialState);

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Impor pengguna</CardTitle>
        <CardDescription>
          Unggah file CSV dengan header <code>username,name,password</code>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} encType="multipart/form-data" className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="file">File CSV</Label>
            <input
              id="file"
              name="file"
              type="file"
              accept=".csv"
              required
              className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
            />
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

          <Button type="submit" disabled={pending}>
            {pending ? "Mengimpor..." : "Impor"}
          </Button>
        </form>

        {state?.summary && (
          <div className="mt-6">
            <p className="text-sm font-medium">
              {state.summary.created} dibuat, {state.summary.failed} gagal
            </p>
            <div className="mt-3 flex flex-col gap-1">
              {state.results?.map((r, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded border border-border px-3 py-2 text-sm"
                >
                  <span>
                    Baris {r.lineNumber}
                    {r.username && ` — ${r.username}`}
                  </span>
                  <span
                    className={r.status === "success" ? "text-primary" : "text-destructive"}
                  >
                    {r.status === "success" ? "Dibuat" : r.message ?? "Gagal"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
