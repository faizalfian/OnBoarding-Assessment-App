"use client";

import { useActionState, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import Image from "next/image";
import { createSoalAction, updateSoalAction, type QuizActionState } from "@/actions/quiz";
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
  nextUrutan?: number;
  defaultPertanyaan?: string;
  tipeSection?: string;
  soal?: {
    id: number;
    urutan: number;
    pertanyaan: string;
    gambarUrl: string | null;
    petunjuk: string | null;
    opsiJawaban: unknown;
    kunciJawaban: string | null;
    bobotSkor: string;
  };
};

export function SoalForm({ kuisId, sectionId, soal, nextUrutan, defaultPertanyaan, tipeSection }: Props) {
  const action = soal ? updateSoalAction : createSoalAction;
  const [state, formAction, pending] = useActionState(action, initialState);

  const opsiJawabanText = Array.isArray(soal?.opsiJawaban) ? soal.opsiJawaban.join("\n") : "";
  const isLikert = tipeSection === "likert";
  const isPilgan = tipeSection === "pilgan";
  const isEssai = tipeSection === "essai";
  const existingLabels = Array.isArray(soal?.opsiJawaban) ? (soal.opsiJawaban as string[]) : [];
  const [opsiList, setOpsiList] = useState<string[]>(
    isPilgan ? (existingLabels.length > 0 ? existingLabels : ["", ""]) : []
  );
  const [kunciJawaban, setKunciJawaban] = useState(soal?.kunciJawaban ?? "");

  function updateOpsi(index: number, value: string) {
    setOpsiList((prev) => prev.map((o, i) => (i === index ? value : o)));
  }

  function addOpsi() {
    setOpsiList((prev) => [...prev, ""]);
  }

  function removeOpsi(index: number) {
    setOpsiList((prev) => {
      const removed = prev[index];
      if (removed === kunciJawaban) setKunciJawaban("");
      return prev.filter((_, i) => i !== index);
    });
  }
  const existingRaw = isEssai && Array.isArray(soal?.opsiJawaban) ? soal.opsiJawaban[0] : "text";
  const existingAnswerType = (existingRaw === "number" || existingRaw === "short_text") ? existingRaw : "text";
  const [answerType, setAnswerType] = useState<"text" | "short_text" | "number">(existingAnswerType);

  const [labelRendah, setLabelRendah] = useState(
    existingLabels[0] ?? (isLikert ? "Sangat tidak yakin" : "")
  );
  const [labelTinggi, setLabelTinggi] = useState(
    existingLabels.length > 1
      ? existingLabels[existingLabels.length - 1]
      : isLikert
        ? "Sangat yakin"
        : ""
  );

  const [gambarUrl, setGambarUrl] = useState<string>(soal?.gambarUrl ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    const fd = new FormData();
    fd.set("file", file);
    const res = await fetch("/api/upload/soal", { method: "POST", body: fd });
    const json = await res.json();
    setUploading(false);
    if (!res.ok) {
      setUploadError(json.error ?? "Upload gagal");
      return;
    }
    setGambarUrl(json.url);
  }

  function removeImage() {
    setGambarUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{soal ? "Edit pertanyaan" : "Pertanyaan baru"}</CardTitle>
        <CardDescription>
          {isLikert
            ? "Section likert: siswa menjawab skala 1-5. Opsi di bawah hanya label ujung rendah & tinggi (opsional)."
            : isEssai
              ? "Section essai: pilih tipe jawaban (teks atau angka)."
              : "Kosongkan opsi untuk pertanyaan tugas_fisik karena tidak menggunakannya."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="kuisId" value={kuisId} />
          <input type="hidden" name="sectionId" value={sectionId} />
          {soal && <input type="hidden" name="id" value={soal.id} />}

          <div className="flex flex-col gap-2">
            <Label htmlFor="urutan">Urutan</Label>
            <Input
              id="urutan"
              name="urutan"
              type="number"
              min={0}
              defaultValue={soal?.urutan ?? nextUrutan ?? 0}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="pertanyaan">Teks pertanyaan</Label>
            <Textarea
              id="pertanyaan"
              name="pertanyaan"
              defaultValue={soal?.pertanyaan ?? defaultPertanyaan}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="petunjuk">Petunjuk / Hint (opsional)</Label>
            <Textarea
              id="petunjuk"
              name="petunjuk"
              defaultValue={soal?.petunjuk ?? ""}
              placeholder="Masukkan petunjuk untuk membantu siswa menjawab pertanyaan ini..."
              rows={4}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Gambar (opsional)</Label>
            {gambarUrl ? (
              <div className="relative w-fit">
                <Image
                  src={gambarUrl}
                  alt="Gambar soal"
                  width={400}
                  height={300}
                  unoptimized
                  className="max-h-48 w-auto rounded-md border object-contain"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -right-2 -top-2 size-6"
                  onClick={removeImage}
                >
                  <X className="size-3" />
                </Button>
              </div>
            ) : (
              <Input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                disabled={uploading}
              />
            )}
            {uploading && <p className="text-sm text-muted-foreground">Mengupload...</p>}
            {uploadError && <p className="text-sm text-destructive">{uploadError}</p>}
            <input type="hidden" name="gambarUrl" value={gambarUrl} />
          </div>

          {isLikert ? (
            <div className="flex flex-col gap-2">
              <Label>Label skala rendah/tinggi (opsional)</Label>
              <div className="flex gap-2">
                <Input
                  value={labelRendah}
                  onChange={(e) => setLabelRendah(e.target.value)}
                  placeholder="Sangat tidak setuju"
                  className="flex-1"
                />
                <Input
                  value={labelTinggi}
                  onChange={(e) => setLabelTinggi(e.target.value)}
                  placeholder="Sangat setuju"
                  className="flex-1"
                />
              </div>
              <input
                type="hidden"
                name="opsiJawaban"
                value={[labelRendah, labelTinggi].filter(Boolean).join("\n")}
              />
            </div>
          ) : isPilgan ? (
            <div className="flex flex-col gap-2">
              <Label>Opsi jawaban</Label>
              {opsiList.map((opsi, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={opsi}
                    onChange={(e) => updateOpsi(index, e.target.value)}
                    placeholder={`Opsi ${index + 1}`}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeOpsi(index)}
                    disabled={opsiList.length <= 2}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={addOpsi} className="self-start">
                <Plus className="size-4" /> Tambah opsi
              </Button>
              <input
                type="hidden"
                name="opsiJawaban"
                value={opsiList.filter((o) => o.trim() !== "").join("\n")}
              />
            </div>
          ) : isEssai ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="answerType">Tipe jawaban</Label>
              <Select value={answerType} onValueChange={(v) => setAnswerType(v as "text" | "short_text" | "number")}>
                <SelectTrigger id="answerType" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Teks panjang</SelectItem>
                  <SelectItem value="short_text">Teks pendek</SelectItem>
                  <SelectItem value="number">Angka</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" name="opsiJawaban" value={answerType} />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Label htmlFor="opsiJawaban">Opsi (satu per baris, opsional)</Label>
              <Textarea
                id="opsiJawaban"
                name="opsiJawaban"
                defaultValue={opsiJawabanText}
                placeholder={"Opsi A\nOpsi B\nOpsi C"}
              />
            </div>
          )}

          {isPilgan ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="kunciJawaban">Kunci jawaban</Label>
              <Select value={kunciJawaban} onValueChange={(v) => setKunciJawaban(v ?? "")}>
                <SelectTrigger id="kunciJawaban" className="w-full">
                  <SelectValue placeholder="Pilih opsi yang benar" />
                </SelectTrigger>
                <SelectContent>
                  {opsiList
                    .filter((o) => o.trim() !== "")
                    .map((opsi, index) => (
                      <SelectItem key={index} value={opsi}>
                        {opsi}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <input type="hidden" name="kunciJawaban" value={kunciJawaban} />
            </div>
          ) : isEssai && answerType === "number" ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="kunciJawaban">Kunci jawaban (angka, untuk koreksi otomatis)</Label>
              <Input
                id="kunciJawaban"
                name="kunciJawaban"
                type="number"
                defaultValue={soal?.kunciJawaban ?? ""}
              />
            </div>
          ) : isEssai && answerType === "short_text" ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="kunciJawaban">Kunci jawaban (teks, untuk koreksi otomatis)</Label>
              <Input
                id="kunciJawaban"
                name="kunciJawaban"
                defaultValue={soal?.kunciJawaban ?? ""}
              />
            </div>
          ) : !isLikert && !isEssai && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="kunciJawaban">Kunci jawaban (opsional, untuk pilgan otomatis)</Label>
              <Input
                id="kunciJawaban"
                name="kunciJawaban"
                defaultValue={soal?.kunciJawaban ?? ""}
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="bobotSkor">Bobot skor</Label>
            <Input
              id="bobotSkor"
              name="bobotSkor"
              type="number"
              step="0.5"
              min={0}
              defaultValue={soal?.bobotSkor ?? (isLikert ? "5" : "1")}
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
