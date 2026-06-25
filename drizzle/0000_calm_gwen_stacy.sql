CREATE TYPE "public"."mode_koreksi" AS ENUM('otomatis', 'manual');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('admin', 'student');--> statement-breakpoint
CREATE TYPE "public"."status_pengerjaan" AS ENUM('belum_mulai', 'berlangsung', 'selesai');--> statement-breakpoint
CREATE TYPE "public"."tipe_section" AS ENUM('pilgan', 'klasifikasi', 'essai', 'opsi_beralasan', 'tugas_fisik', 'likert');--> statement-breakpoint
CREATE TABLE "jawaban" (
	"id" serial PRIMARY KEY NOT NULL,
	"siswa_id" integer NOT NULL,
	"soal_id" integer NOT NULL,
	"isi_jawaban" jsonb,
	"skor_otomatis" numeric(6, 2),
	"submitted_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "jawaban_siswa_soal_unique" UNIQUE("siswa_id","soal_id")
);
--> statement-breakpoint
CREATE TABLE "kuis" (
	"id" serial PRIMARY KEY NOT NULL,
	"judul" varchar(200) NOT NULL,
	"deskripsi" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pengerjaan_section" (
	"id" serial PRIMARY KEY NOT NULL,
	"siswa_id" integer NOT NULL,
	"section_id" integer NOT NULL,
	"status" "status_pengerjaan" DEFAULT 'belum_mulai' NOT NULL,
	"started_at" timestamp with time zone,
	"finished_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pengerjaan_section_siswa_section_unique" UNIQUE("siswa_id","section_id")
);
--> statement-breakpoint
CREATE TABLE "penilaian_manual" (
	"id" serial PRIMARY KEY NOT NULL,
	"jawaban_id" integer NOT NULL,
	"skor_manual" integer,
	"label_orientasi" varchar(100),
	"catatan" text,
	"dinilai_oleh_user_id" integer,
	"dinilai_pada" timestamp with time zone,
	CONSTRAINT "penilaian_manual_jawaban_id_unique" UNIQUE("jawaban_id")
);
--> statement-breakpoint
CREATE TABLE "section" (
	"id" serial PRIMARY KEY NOT NULL,
	"kuis_id" integer NOT NULL,
	"judul" varchar(200) NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	"tipe_section" "tipe_section" NOT NULL,
	"mode_koreksi" "mode_koreksi" DEFAULT 'otomatis' NOT NULL,
	"durasi_menit" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "siswa" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"nama_lengkap" varchar(150),
	"agama" varchar(50),
	"kecamatan" varchar(100),
	"transportasi" varchar(50),
	"preferensi_karir" varchar(100),
	"punya_laptop" boolean,
	"profile_completed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "siswa_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "soal" (
	"id" serial PRIMARY KEY NOT NULL,
	"section_id" integer NOT NULL,
	"urutan" integer DEFAULT 0 NOT NULL,
	"pertanyaan" text NOT NULL,
	"petunjuk" text,
	"gambar_url" text,
	"opsi_jawaban" jsonb,
	"kunci_jawaban" text,
	"bobot_skor" numeric(6, 2) DEFAULT '1' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(100) NOT NULL,
	"password" text NOT NULL,
	"role" "role" DEFAULT 'student' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
ALTER TABLE "jawaban" ADD CONSTRAINT "jawaban_siswa_id_siswa_id_fk" FOREIGN KEY ("siswa_id") REFERENCES "public"."siswa"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jawaban" ADD CONSTRAINT "jawaban_soal_id_soal_id_fk" FOREIGN KEY ("soal_id") REFERENCES "public"."soal"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_siswa_id_siswa_id_fk" FOREIGN KEY ("siswa_id") REFERENCES "public"."siswa"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_section_id_section_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."section"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "penilaian_manual" ADD CONSTRAINT "penilaian_manual_jawaban_id_jawaban_id_fk" FOREIGN KEY ("jawaban_id") REFERENCES "public"."jawaban"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "penilaian_manual" ADD CONSTRAINT "penilaian_manual_dinilai_oleh_user_id_users_id_fk" FOREIGN KEY ("dinilai_oleh_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "section" ADD CONSTRAINT "section_kuis_id_kuis_id_fk" FOREIGN KEY ("kuis_id") REFERENCES "public"."kuis"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "siswa" ADD CONSTRAINT "siswa_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "soal" ADD CONSTRAINT "soal_section_id_section_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."section"("id") ON DELETE cascade ON UPDATE no action;