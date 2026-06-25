/*
 Navicat Premium Dump SQL

 Source Server         : Onboarding
 Source Server Type    : PostgreSQL
 Source Server Version : 160013 (160013)
 Source Host           : localhost:5433
 Source Catalog        : cbt_engine_db
 Source Schema         : public

 Target Server Type    : PostgreSQL
 Target Server Version : 160013 (160013)
 File Encoding         : 65001

 Date: 25/06/2026 23:52:02
*/


-- ----------------------------
-- Type structure for mode_koreksi
-- ----------------------------
DROP TYPE IF EXISTS "public"."mode_koreksi";
CREATE TYPE "public"."mode_koreksi" AS ENUM (
  'otomatis',
  'manual'
);

-- ----------------------------
-- Type structure for role
-- ----------------------------
DROP TYPE IF EXISTS "public"."role";
CREATE TYPE "public"."role" AS ENUM (
  'admin',
  'student'
);

-- ----------------------------
-- Type structure for status_pengerjaan
-- ----------------------------
DROP TYPE IF EXISTS "public"."status_pengerjaan";
CREATE TYPE "public"."status_pengerjaan" AS ENUM (
  'belum_mulai',
  'berlangsung',
  'selesai'
);

-- ----------------------------
-- Type structure for tipe_section
-- ----------------------------
DROP TYPE IF EXISTS "public"."tipe_section";
CREATE TYPE "public"."tipe_section" AS ENUM (
  'pilgan',
  'klasifikasi',
  'essai',
  'opsi_beralasan',
  'tugas_fisik',
  'likert'
);

-- ----------------------------
-- Sequence structure for jawaban_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."jawaban_id_seq";
CREATE SEQUENCE "public"."jawaban_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for kuis_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."kuis_id_seq";
CREATE SEQUENCE "public"."kuis_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for pengerjaan_section_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."pengerjaan_section_id_seq";
CREATE SEQUENCE "public"."pengerjaan_section_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for penilaian_manual_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."penilaian_manual_id_seq";
CREATE SEQUENCE "public"."penilaian_manual_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for section_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."section_id_seq";
CREATE SEQUENCE "public"."section_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for siswa_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."siswa_id_seq";
CREATE SEQUENCE "public"."siswa_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for soal_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."soal_id_seq";
CREATE SEQUENCE "public"."soal_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Sequence structure for users_id_seq
-- ----------------------------
DROP SEQUENCE IF EXISTS "public"."users_id_seq";
CREATE SEQUENCE "public"."users_id_seq" 
INCREMENT 1
MINVALUE  1
MAXVALUE 2147483647
START 1
CACHE 1;

-- ----------------------------
-- Table structure for jawaban
-- ----------------------------
DROP TABLE IF EXISTS "public"."jawaban";
CREATE TABLE "public"."jawaban" (
  "id" int4 NOT NULL DEFAULT nextval('jawaban_id_seq'::regclass),
  "siswa_id" int4 NOT NULL,
  "soal_id" int4 NOT NULL,
  "isi_jawaban" jsonb,
  "skor_otomatis" numeric(6,2),
  "submitted_at" timestamptz(6),
  "updated_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of jawaban
-- ----------------------------
INSERT INTO "public"."jawaban" VALUES (10, 4, 10, '"Mendesain karakter dan dunia khayalan."', NULL, '2026-06-25 11:14:03.754+00', '2026-06-25 10:21:18.328+00');
INSERT INTO "public"."jawaban" VALUES (11, 4, 8, '"Mencari tahu kenapa sebuah alat rusak lalu memperbaikinya."', NULL, '2026-06-25 11:14:03.754+00', '2026-06-25 10:21:19.753+00');
INSERT INTO "public"."jawaban" VALUES (12, 7, 7, '"Mengarang dan menyusun jalan cerita yang seru."', NULL, '2026-06-25 14:19:36.528+00', '2026-06-25 13:14:10.795+00');
INSERT INTO "public"."jawaban" VALUES (14, 7, 9, '"Menemukan banyak kemungkinan yang menarik."', NULL, '2026-06-25 14:19:36.528+00', '2026-06-25 13:13:58.128+00');
INSERT INTO "public"."jawaban" VALUES (15, 7, 10, '"Mendesain karakter dan dunia khayalan."', NULL, '2026-06-25 14:19:36.528+00', '2026-06-25 13:13:59.88+00');
INSERT INTO "public"."jawaban" VALUES (16, 7, 11, '"Memecahkan teka-teki logika langkah demi langkah."', NULL, '2026-06-25 14:19:36.528+00', '2026-06-25 13:14:02.144+00');
INSERT INTO "public"."jawaban" VALUES (13, 7, 8, '"Mencari tahu kenapa sebuah alat rusak lalu memperbaikinya."', NULL, '2026-06-25 14:19:36.528+00', '2026-06-25 14:19:34.106+00');
INSERT INTO "public"."jawaban" VALUES (27, 7, 12, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:42.219+00');
INSERT INTO "public"."jawaban" VALUES (28, 7, 13, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:43.112+00');
INSERT INTO "public"."jawaban" VALUES (29, 7, 15, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:44.029+00');
INSERT INTO "public"."jawaban" VALUES (30, 7, 16, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:45.982+00');
INSERT INTO "public"."jawaban" VALUES (31, 7, 17, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:47.085+00');
INSERT INTO "public"."jawaban" VALUES (32, 7, 18, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:48.87+00');
INSERT INTO "public"."jawaban" VALUES (33, 7, 19, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:50.403+00');
INSERT INTO "public"."jawaban" VALUES (34, 7, 20, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:52.417+00');
INSERT INTO "public"."jawaban" VALUES (35, 7, 21, '"4"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:54.36+00');
INSERT INTO "public"."jawaban" VALUES (36, 7, 22, '"5"', NULL, '2026-06-25 14:19:57.936+00', '2026-06-25 14:19:55.322+00');

-- ----------------------------
-- Table structure for kuis
-- ----------------------------
DROP TABLE IF EXISTS "public"."kuis";
CREATE TABLE "public"."kuis" (
  "id" int4 NOT NULL DEFAULT nextval('kuis_id_seq'::regclass),
  "judul" varchar(200) COLLATE "pg_catalog"."default" NOT NULL,
  "deskripsi" text COLLATE "pg_catalog"."default",
  "is_active" bool NOT NULL DEFAULT true,
  "created_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of kuis
-- ----------------------------
INSERT INTO "public"."kuis" VALUES (1, 'Contoh Asesmen Penjurusan', 'Quiz sample untuk uji coba engine', 'f', '2026-06-23 20:57:48.939632+00');
INSERT INTO "public"."kuis" VALUES (4, 'Asesmen Tahap 2 Aptitude Akademik', NULL, 'f', '2026-06-25 07:45:13.933613+00');
INSERT INTO "public"."kuis" VALUES (3, 'Asesmen Tahap 1 Minat SelfEfficacy', 'Asesmen Tahap 1 Minat SelfEfficacy', 'f', '2026-06-25 07:35:22.363126+00');
INSERT INTO "public"."kuis" VALUES (5, 'Asesmen Tahap 2 Aptitude Akademik Bagian E', NULL, 'f', '2026-06-25 16:24:15.766361+00');
INSERT INTO "public"."kuis" VALUES (6, 'Asesmen Tahap 2 Aptitude Akademik Bagian F', NULL, 't', '2026-06-25 16:30:36.318518+00');

-- ----------------------------
-- Table structure for pengerjaan_section
-- ----------------------------
DROP TABLE IF EXISTS "public"."pengerjaan_section";
CREATE TABLE "public"."pengerjaan_section" (
  "id" int4 NOT NULL DEFAULT nextval('pengerjaan_section_id_seq'::regclass),
  "siswa_id" int4 NOT NULL,
  "section_id" int4 NOT NULL,
  "status" "public"."status_pengerjaan" NOT NULL DEFAULT 'belum_mulai'::status_pengerjaan,
  "started_at" timestamptz(6),
  "finished_at" timestamptz(6),
  "created_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of pengerjaan_section
-- ----------------------------

-- ----------------------------
-- Table structure for penilaian_manual
-- ----------------------------
DROP TABLE IF EXISTS "public"."penilaian_manual";
CREATE TABLE "public"."penilaian_manual" (
  "id" int4 NOT NULL DEFAULT nextval('penilaian_manual_id_seq'::regclass),
  "jawaban_id" int4 NOT NULL,
  "skor_manual" int4,
  "label_orientasi" varchar(100) COLLATE "pg_catalog"."default",
  "catatan" text COLLATE "pg_catalog"."default",
  "dinilai_oleh_user_id" int4,
  "dinilai_pada" timestamptz(6)
)
;

-- ----------------------------
-- Records of penilaian_manual
-- ----------------------------

-- ----------------------------
-- Table structure for section
-- ----------------------------
DROP TABLE IF EXISTS "public"."section";
CREATE TABLE "public"."section" (
  "id" int4 NOT NULL DEFAULT nextval('section_id_seq'::regclass),
  "kuis_id" int4 NOT NULL,
  "judul" varchar(200) COLLATE "pg_catalog"."default" NOT NULL,
  "urutan" int4 NOT NULL DEFAULT 0,
  "tipe_section" "public"."tipe_section" NOT NULL,
  "mode_koreksi" "public"."mode_koreksi" NOT NULL DEFAULT 'otomatis'::mode_koreksi,
  "durasi_menit" int4,
  "created_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of section
-- ----------------------------
INSERT INTO "public"."section" VALUES (1, 1, 'Pilihan Ganda', 0, 'pilgan', 'otomatis', 10, '2026-06-23 20:57:48.943815+00');
INSERT INTO "public"."section" VALUES (2, 1, 'Klasifikasi Minat', 1, 'klasifikasi', 'otomatis', 10, '2026-06-23 20:57:48.974382+00');
INSERT INTO "public"."section" VALUES (3, 1, 'Esai Singkat', 2, 'essai', 'manual', 15, '2026-06-23 20:57:48.978804+00');
INSERT INTO "public"."section" VALUES (4, 1, 'Opsi Beralasan', 3, 'opsi_beralasan', 'manual', 10, '2026-06-23 20:57:48.984146+00');
INSERT INTO "public"."section" VALUES (5, 1, 'Tugas Fisik', 4, 'tugas_fisik', 'manual', 20, '2026-06-23 20:57:48.989243+00');
INSERT INTO "public"."section" VALUES (6, 3, 'Bagian A — Mana yang Lebih Kamu Suka?', 1, 'klasifikasi', 'otomatis', 10, '2026-06-25 09:29:02.570385+00');
INSERT INTO "public"."section" VALUES (8, 3, 'Bagian B — Seberapa Yakin Kamu?', 2, 'likert', 'manual', NULL, '2026-06-25 13:51:22.021529+00');
INSERT INTO "public"."section" VALUES (9, 4, 'A. Penalaran Verbal', 1, 'pilgan', 'otomatis', 8, '2026-06-25 15:11:49.69586+00');
INSERT INTO "public"."section" VALUES (10, 4, 'B. Penalaran Numerik / Aritmatik', 2, 'essai', 'otomatis', 15, '2026-06-25 15:28:30.674098+00');
INSERT INTO "public"."section" VALUES (11, 4, 'C. Penalaran Abstrak / Logis', 3, 'pilgan', 'otomatis', 5, '2026-06-25 15:49:44.527421+00');
INSERT INTO "public"."section" VALUES (12, 4, 'D. Penalaran Spasial', 4, 'pilgan', 'otomatis', 5, '2026-06-25 16:13:29.51684+00');
INSERT INTO "public"."section" VALUES (13, 5, 'E1. Berpikir Divergen', 1, 'essai', 'manual', 3, '2026-06-25 16:24:52.747987+00');
INSERT INTO "public"."section" VALUES (14, 5, 'E2. Berpikir Difergen', 2, 'tugas_fisik', 'manual', 6, '2026-06-25 16:27:07.447752+00');
INSERT INTO "public"."section" VALUES (15, 6, 'F Kategorisasi Bertema', 0, 'essai', 'manual', 5, '2026-06-25 16:46:47.864274+00');

-- ----------------------------
-- Table structure for siswa
-- ----------------------------
DROP TABLE IF EXISTS "public"."siswa";
CREATE TABLE "public"."siswa" (
  "id" int4 NOT NULL DEFAULT nextval('siswa_id_seq'::regclass),
  "user_id" int4 NOT NULL,
  "nama_lengkap" varchar(150) COLLATE "pg_catalog"."default",
  "agama" varchar(50) COLLATE "pg_catalog"."default",
  "kecamatan" varchar(100) COLLATE "pg_catalog"."default",
  "transportasi" varchar(50) COLLATE "pg_catalog"."default",
  "preferensi_karir" varchar(100) COLLATE "pg_catalog"."default",
  "punya_laptop" bool,
  "profile_completed" bool NOT NULL DEFAULT false,
  "created_at" timestamptz(6) NOT NULL DEFAULT now(),
  "updated_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of siswa
-- ----------------------------
INSERT INTO "public"."siswa" VALUES (1, 2, 'Budi Santoso', 'Islam', 'Cibinong', 'Sepeda Motor', 'Software Engineer', 't', 't', '2026-06-23 20:09:47.679621+00', '2026-06-23 20:09:47.679621+00');
INSERT INTO "public"."siswa" VALUES (2, 3, 'Siswa Satu Test', 'Islam', 'Cibinong', 'Sepeda Motor', 'Software Engineer', 't', 't', '2026-06-23 21:24:57.858116+00', '2026-06-23 21:24:57.858116+00');
INSERT INTO "public"."siswa" VALUES (3, 10, 'Alfian', 'Islam', 'Wiradesa', 'Bis', 'Kuliah', 't', 't', '2026-06-25 09:24:42.077015+00', '2026-06-25 09:24:42.077015+00');
INSERT INTO "public"."siswa" VALUES (4, 7, 'FAIZ', 'Islam', 'JKJ', 'KJKF', 'FEFEFE', 't', 't', '2026-06-25 09:27:35.896534+00', '2026-06-25 09:27:35.896534+00');
INSERT INTO "public"."siswa" VALUES (5, 11, 'Alfian', 'Islam', 'Bsns', 'Bsjzjzj', 'Hxjjz', 't', 't', '2026-06-25 10:05:36.314807+00', '2026-06-25 10:05:36.314807+00');
INSERT INTO "public"."siswa" VALUES (6, 12, 'Alfian', 'Islam', 'nsjjs', '+2!!$', 'hahhs', 't', 't', '2026-06-25 11:17:49.007232+00', '2026-06-25 11:17:49.007232+00');
INSERT INTO "public"."siswa" VALUES (7, 14, 'Jsjhs', 'Islam', 'Jajj', 'Nsjja', 'Jsjja', 't', 't', '2026-06-25 11:20:16.044722+00', '2026-06-25 11:20:16.044722+00');

-- ----------------------------
-- Table structure for soal
-- ----------------------------
DROP TABLE IF EXISTS "public"."soal";
CREATE TABLE "public"."soal" (
  "id" int4 NOT NULL DEFAULT nextval('soal_id_seq'::regclass),
  "section_id" int4 NOT NULL,
  "urutan" int4 NOT NULL DEFAULT 0,
  "pertanyaan" text COLLATE "pg_catalog"."default" NOT NULL,
  "opsi_jawaban" jsonb,
  "kunci_jawaban" text COLLATE "pg_catalog"."default",
  "bobot_skor" numeric(6,2) NOT NULL DEFAULT '1'::numeric,
  "created_at" timestamptz(6) NOT NULL DEFAULT now(),
  "gambar_url" text COLLATE "pg_catalog"."default",
  "petunjuk" text COLLATE "pg_catalog"."default"
)
;

-- ----------------------------
-- Records of soal
-- ----------------------------
INSERT INTO "public"."soal" VALUES (1, 1, 0, '2 + 2 = ?', '["3", "4", "5"]', '4', 1.00, '2026-06-23 20:57:48.95723+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (2, 1, 1, 'Ibu kota Indonesia?', '["Bandung", "Jakarta", "Surabaya"]', 'Jakarta', 1.00, '2026-06-23 20:57:48.972049+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (3, 2, 0, 'Saya lebih suka bekerja dengan...', '["Mesin", "Orang", "Data"]', NULL, 1.00, '2026-06-23 20:57:48.976597+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (4, 3, 0, 'Ceritakan pengalaman organisasi Anda.', NULL, NULL, 1.00, '2026-06-23 20:57:48.981375+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (5, 4, 0, 'Pilih bidang minat dan jelaskan alasannya.', '["RPL", "TKJ", "DKV"]', NULL, 1.00, '2026-06-23 20:57:48.986809+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (6, 5, 0, 'Kerjakan lembar gambar yang dibagikan, lalu konfirmasi di bawah.', NULL, NULL, 1.00, '2026-06-23 20:57:48.991493+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (7, 6, 1, 'Mana yang Lebih Kamu Suka?', '["Mengarang dan menyusun jalan cerita yang seru.", "Menyusun urutan langkah supaya antre jajan di kantin jadi cepat dan tertib."]', NULL, 1.00, '2026-06-25 09:39:21.48641+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (8, 6, 2, 'Mana yang Lebih Kamu Suka?', '["Mencari tahu kenapa sebuah alat rusak lalu memperbaikinya.", "Merancang tampilan dan suasana sesuatu agar terasa hidup."]', NULL, 1.00, '2026-06-25 09:39:43.808478+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (9, 6, 3, 'Mana yang Lebih Kamu Suka?', '["Menemukan satu jawaban yang pasti benar.", "Menemukan banyak kemungkinan yang menarik."]', NULL, 1.00, '2026-06-25 09:41:14.520596+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (10, 6, 4, 'Mana yang Lebih Kamu Suka?', '["Mendesain karakter dan dunia khayalan.", "Membuat jadwal piket kelas yang rapi dan tidak bentrok."]', NULL, 1.00, '2026-06-25 09:42:01.50942+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (11, 6, 5, 'Bagian A — Mana yang Lebih Kamu Suka?', '["Memecahkan teka-teki logika langkah demi langkah.", "Menggambar komik pendek."]', NULL, 1.00, '2026-06-25 09:42:18.73387+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (12, 8, 1, 'Aku yakin bisa mempelajari hal teknis yang baru, walau awalnya terasa sulit.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:14:02.746242+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (13, 8, 2, 'Kalau menemui masalah yang sulit, aku cenderung terus mencoba.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:14:14.283799+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (15, 8, 3, 'Aku yakin bisa membuat sesuatu (cerita, program, atau gambar) dari nol.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:13.195951+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (16, 8, 4, 'Aku nyaman belajar dengan cara mencoba sendiri.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:21.560858+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (17, 8, 5, 'Aku percaya kemampuanku bisa berkembang lewat latihan.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:27.087637+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (18, 8, 6, 'Aku tidak mudah menyerah saat hasil belum sesuai harapan.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:32.967587+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (19, 8, 7, 'Aku berani mencoba hal yang belum pernah kulakukan.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:38.662459+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (20, 8, 8, 'Aku bisa fokus mengerjakan sesuatu sampai selesai.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:43.495379+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (21, 8, 9, 'Aku menganggap kesalahan sebagai bagian dari belajar.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:48.601693+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (22, 8, 10, 'Aku yakin bisa mengejar ketinggalan kalau mau berusaha.', '["Sangat tidak yakin", "Sangat yakin"]', NULL, 5.00, '2026-06-25 14:17:54.65816+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (23, 9, 1, 'PENULIS : BUKU = PELUKIS : ?', '["Kuas", "Cat", "Lukisan", "Kanvas"]', 'Lukisan', 1.00, '2026-06-25 15:20:30.257125+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (24, 9, 2, 'Manakah yang tidak sekelompok?', '["Mangga", "Apel", "Wortel", "Jeruk"]', 'Wortel', 1.00, '2026-06-25 15:21:13.41708+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (25, 9, 3, 'Semua siswa kelas itu bisa berenang. Doni siswa kelas itu. Maka Doni …', '["Bisa berenang", "Tidak bisa berenang", "Belum tentu bisa berenang", "Sedang belajar berenang"]', 'Bisa berenang', 1.00, '2026-06-25 15:22:49.889138+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (26, 9, 4, 'Lawan kata dari "naik" adalah', '["Lari", "Turun", "Lompat", "Berhenti"]', 'Turun', 1.00, '2026-06-25 15:22:55.746999+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (27, 9, 5, 'panas : dingin = terang : ?', '["Siang", "Lampu", "Gelap", "Matahari"]', 'Gelap', 1.00, '2026-06-25 15:25:37.790684+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (28, 9, 6, '"Pandai" paling dekat maknanya dengan …', '["Malas", "Cerdas", "Lambat", "Ramah"]', 'Cerdas', 1.00, '2026-06-25 15:26:10.861054+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (29, 9, 7, 'guru : mengajar = petani : ?', '["Menjual", "Bertani", "Memasak", "Menggambar"]', 'Bertani', 1.00, '2026-06-25 15:27:01.587189+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (30, 9, 8, 'DOKTER : RUMAH SAKIT = GURU : ?', '["Murid", "Sekolah", "Buku", "Seragam"]', 'Sekolah', 1.00, '2026-06-25 15:27:50.148819+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (31, 10, 1, 'Lanjutkan: 3, 6, 12, 24, …', '["number"]', '48', 1.00, '2026-06-25 15:40:52.88644+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (32, 10, 2, 'Lanjutkan: 1, 4, 9, 16, …', '["number"]', '25', 1.00, '2026-06-25 15:41:29.540291+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (33, 10, 3, 'Harga 1 buku Rp5.000. Berapa harga 7 buku?', '["number"]', '35000', 1.00, '2026-06-25 15:47:18.476873+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (34, 10, 4, 'Lanjutkan: 2, 5, 11, 23, …', '["number"]', '47', 1.00, '2026-06-25 15:47:37.592932+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (35, 10, 5, 'Sebuah game punya 5 level, tiap level 8 musuh. Total musuh?', '["number"]', '40', 1.00, '2026-06-25 15:47:58.188537+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (36, 10, 6, 'Lanjutkan: 2, 5, 8, 11, …', '["number"]', '14', 1.00, '2026-06-25 15:48:13.869643+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (37, 10, 7, '24 siswa dibagi rata menjadi 4 kelompok. Berapa anggota tiap kelompok?', '["number"]', '6', 1.00, '2026-06-25 15:48:25.269409+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (38, 10, 8, 'Lanjutkan: 1, 1, 2, 3, 5, 8, …', '["number"]', '13', 1.00, '2026-06-25 15:48:42.526385+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (39, 11, 1, 'Jika hari ini Selasa, 3 hari lagi hari …', '["Kamis", "Jumat", "Sabtu", "Rabu"]', 'Jumat', 1.00, '2026-06-25 15:55:52.670898+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (40, 11, 2, 'Diketahui A lebih besar dari B, dan B lebih besar dari C. Maka A … C', '["Lebih besar dari", "Lebih kecil dari", "Sama dengan", "tidak bisa ditentukan"]', 'Lebih besar dari', 1.00, '2026-06-25 15:56:43.941528+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (41, 11, 3, 'Lanjutkan pola huruf: A, C, E, G, …', '["H", "I", "J", "K"]', 'I', 1.00, '2026-06-25 15:57:06.853955+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (42, 11, 4, '"Jika hujan maka jalan basah." Jalan kering. Apakah tadi hujan?', '["Ya, pasti hujan", "Tidak, pasti tidak hujan", "Belum tentu, bisa saja hujan tapi jalan terlindung", "Tidak bisa disimpulkan sama sekali"]', 'Tidak, pasti tidak hujan', 1.00, '2026-06-25 15:57:56.113751+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (43, 11, 5, 'Lanjutkan urutan: Pagi, Siang, Sore, …', '["Subuh", "Malam", "Dini hari", "Senja)"]', 'Malam', 1.00, '2026-06-25 15:58:30.732018+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (44, 11, 6, '"Semua kucing punya ekor. Mimi punya ekor." Apakah Mimi pasti seekor kucing?', '["Ya, pasti kucing", "Tidak mungkin kucing", "Belum tentu — bisa hewan lain berekor", "Tidak ada cukup info untuk menjawab"]', 'Belum tentu — bisa hewan lain berekor', 1.00, '2026-06-25 15:59:11.86814+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (45, 11, 7, 'Lanjutkan pola huruf: Z, X, V, T, …', '["S", "Q", "R", "U"]', 'R', 1.00, '2026-06-25 15:59:33.213038+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (46, 11, 8, 'Lengkapi sel yang kosong (lihat gambar)', '["Opsi A", "Opsi B", "Opsi C", "Opsi D"]', 'Opsi A', 1.00, '2026-06-25 16:09:44.714433+00', '/uploads/soal/1782403742386-69zw0ekzk7.png', NULL);
INSERT INTO "public"."soal" VALUES (47, 12, 1, 'Manakah huruf R yang DICERMINKAN, bukan sekadar diputar?', '["A", "B", "C", "D"]', 'B', 1.00, '2026-06-25 16:20:18.37463+00', '/uploads/soal/1782404406841-j6p5pr4ubsf.png', NULL);
INSERT INTO "public"."soal" VALUES (48, 12, 2, 'Jaring-jaring mana yang bisa dilipat menjadi sebuah kubus?', '["A", "B", "C", "D"]', 'A', 1.00, '2026-06-25 16:20:41.851202+00', '/uploads/soal/1782404432070-pkjrd1aeye.png', NULL);
INSERT INTO "public"."soal" VALUES (49, 12, 3, 'Berapa titik yang seharusnya ada pada kotak ke-5?', '["A", "B", "C", "D"]', 'A', 1.00, '2026-06-25 16:21:13.304772+00', '/uploads/soal/1782404460339-224c6mg8czl.png', NULL);
INSERT INTO "public"."soal" VALUES (50, 12, 4, 'Mana bayangan cermin yang benar dari gambar acuan?', '["A", "B", "C", "D"]', 'A', 1.00, '2026-06-25 16:21:36.753704+00', '/uploads/soal/1782404487288-ehphyuobg7.png', NULL);
INSERT INTO "public"."soal" VALUES (51, 13, 1, 'Sebutkan sebanyak mungkin kegunaan dari sebuah EMBER dalam 3 menit. Tulis di kotak jawaban Form', '["text"]', NULL, 1.00, '2026-06-25 16:25:15.069739+00', NULL, NULL);
INSERT INTO "public"."soal" VALUES (52, 15, 1, 'Kelompokkan menjadi 2 kelompok (masing-masing kelompok berisi 2 gambar) menurut temamu sendiri, lalu jelaskan alasan pengelompokanmu', '["text"]', NULL, 1.00, '2026-06-25 16:50:59.682844+00', '/uploads/soal/1782406254618-sasgfa38pba.png', 'Contoh Menjawab: 
Kelompok 1 : Gambar 1 dan 2
Kelompok 2 : Gambar 3 dan 4

Alasan: 
Tulis alasan sesuai dengan pendapatmu sendiri kenapa memilih gambar 1 dan 2 sebagai kelompok 1 dan kenapa sisanya kelompok 2');

-- ----------------------------
-- Table structure for users
-- ----------------------------
DROP TABLE IF EXISTS "public"."users";
CREATE TABLE "public"."users" (
  "id" int4 NOT NULL DEFAULT nextval('users_id_seq'::regclass),
  "username" varchar(100) COLLATE "pg_catalog"."default" NOT NULL,
  "password" text COLLATE "pg_catalog"."default" NOT NULL,
  "role" "public"."role" NOT NULL DEFAULT 'student'::role,
  "created_at" timestamptz(6) NOT NULL DEFAULT now()
)
;

-- ----------------------------
-- Records of users
-- ----------------------------
INSERT INTO "public"."users" VALUES (1, 'admin', '$2b$10$wGgoCfvx0Uq9DKd3wH3oGelGq18M.pV6EIwiURz1vB7CTPFrZNs8i', 'admin', '2026-06-23 20:05:58.963088+00');
INSERT INTO "public"."users" VALUES (2, 'siswa1', '$2b$10$z7GknPHiICLM8V7kECzQy.yjQwKJwgo8VJb63mwJCq40DlQJTT4A2', 'student', '2026-06-23 20:06:23.604515+00');
INSERT INTO "public"."users" VALUES (3, 'siswa01', '$2b$10$BXQAlGmczvTPVNueOQq/R.ycfLPhRBJi2LQKcrVWrHmd8WcCDN1.O', 'student', '2026-06-23 20:57:43.347506+00');
INSERT INTO "public"."users" VALUES (4, 'siswa02', '$2b$10$4yI2kJP6I3BQ9XKcKckLeucah7pA1GqmVixAofa9ctw7AZNw/wbha', 'student', '2026-06-23 20:57:43.436444+00');
INSERT INTO "public"."users" VALUES (5, 'siswa03', '$2b$10$dWoLTfjp3HSat8wafzBohuKZMNmP.ki33KtvEdArCXIV/awivqCeC', 'student', '2026-06-23 20:57:43.51226+00');
INSERT INTO "public"."users" VALUES (6, 'siswa04', '$2b$10$ccP66cSAarp31wHs6/ecresw5jj9cS8U7XSKhhQICQ8d3XvVDsOo.', 'student', '2026-06-23 20:57:43.587793+00');
INSERT INTO "public"."users" VALUES (7, 'siswa05', '$2b$10$.vu5ALDSbjEdJRIkzQR6aOgD7docjU31xuXDyi9zbWFkeqzdyZUfK', 'student', '2026-06-23 20:57:43.664355+00');
INSERT INTO "public"."users" VALUES (8, 'siswa06', '$2b$10$lMtdXNREaaNOYgPVznMa5OJB5kS1Hiy0/J/Z8kkvQPn/UJRDv.BDy', 'student', '2026-06-23 20:57:43.748352+00');
INSERT INTO "public"."users" VALUES (9, 'siswa07', '$2b$10$2U2d1KcRXwHlKNw7KItKRe62uhVJWrUhbwhS6qdD.V5KpT3XPp6oK', 'student', '2026-06-23 20:57:43.83278+00');
INSERT INTO "public"."users" VALUES (10, 'siswa08', '$2b$10$NZ8CRJ1.xWs14MCrXu0RBuNHhP.JHk4h0E11avuaE1gZk5/Icic/6', 'student', '2026-06-23 20:57:43.917006+00');
INSERT INTO "public"."users" VALUES (11, 'siswa09', '$2b$10$9DIWaoTl6ipP1mo5kwqdYeX/bH/3ei9UHLUKZEuIPd8Tdg8BFV6sK', 'student', '2026-06-23 20:57:44.006337+00');
INSERT INTO "public"."users" VALUES (12, 'siswa10', '$2b$10$QQ25TrKf2YwcNo4eAo8Po.hkcSPKhiwWBnhP.Wg9PflessdxSLZgi', 'student', '2026-06-23 20:57:44.09713+00');
INSERT INTO "public"."users" VALUES (13, 'siswa11', '$2b$10$LAFdUkDpO1YKHIjLLyjX4eGN9aegvq2MknZvutF/WK.wa6lj1HWLC', 'student', '2026-06-23 20:57:44.181981+00');
INSERT INTO "public"."users" VALUES (14, 'siswa12', '$2b$10$xe/tYXnybI3nHtwOzHAYQOGL/vLA5gzr2mLCbceu2/t2R.XGm8OgS', 'student', '2026-06-23 20:57:44.257979+00');
INSERT INTO "public"."users" VALUES (15, 'siswa13', '$2b$10$tCaEr2Wfv2JhEb9q.rBlQOtrNXKoKWdak.35TYW23ben2xmtjlIuK', 'student', '2026-06-23 20:57:44.332728+00');
INSERT INTO "public"."users" VALUES (16, 'siswa14', '$2b$10$KkotOj3W8D2QiUwhsHDuHe68tLrGe8tVN6uby4FVCQg3geqxZmGhq', 'student', '2026-06-23 20:57:44.407531+00');
INSERT INTO "public"."users" VALUES (17, 'siswa15', '$2b$10$5d/JIXkzpl6FZpwXK16S8ePlJ359dkPmGLX5IiZSeaTa7DjsfhF9m', 'student', '2026-06-23 20:57:44.48216+00');
INSERT INTO "public"."users" VALUES (18, 'siswa16', '$2b$10$wcguf4B9NI2jH4zzU71nyOWI3RaRdCi0oSzIPKOIBtAO23I3bvrBS', 'student', '2026-06-23 20:57:44.558494+00');
INSERT INTO "public"."users" VALUES (19, 'siswa17', '$2b$10$04EkM8Om/y0rJ8OeBkyME.4xproV80ItP4SMSvvbWde0w9in5/u06', 'student', '2026-06-23 20:57:44.634696+00');
INSERT INTO "public"."users" VALUES (20, 'siswa18', '$2b$10$BLhgCV3cW8g4f7niY0Dh3uEAslTT1Tl9mX11mWIblXVtSBKsG9iC2', 'student', '2026-06-23 20:57:44.708316+00');
INSERT INTO "public"."users" VALUES (21, 'siswa19', '$2b$10$3Ix.bQpYLUvb8e82128nrO8NVlDbr7tYljj1YSOeY4e33LrLgi0r2', 'student', '2026-06-23 20:57:44.794631+00');
INSERT INTO "public"."users" VALUES (22, 'siswa20', '$2b$10$ccP9Vkm7FwnHa.Kjd8YqV.JV7Ia/4O6OYjJokxv6.v2AAFZs5Ebwa', 'student', '2026-06-23 20:57:44.872166+00');
INSERT INTO "public"."users" VALUES (23, 'siswa21', '$2b$10$POYLSoPytUiH/kfDHzW9durZCz74PJOtA1NtqBiuJhz9vjdhAnyLi', 'student', '2026-06-23 20:57:44.946262+00');
INSERT INTO "public"."users" VALUES (24, 'siswa22', '$2b$10$3Qh3RcY1b4aZiQ7NyhnfTulg7R3ZwQqW98HRB2cV/jn8xu0/WZFIS', 'student', '2026-06-23 20:57:45.019668+00');
INSERT INTO "public"."users" VALUES (25, 'siswa23', '$2b$10$.Sbhc1THyycMf95pHApsZ.2RtFDCUntmjYGHMG8OoDz3wlkZTGLey', 'student', '2026-06-23 20:57:45.098903+00');
INSERT INTO "public"."users" VALUES (26, 'siswa24', '$2b$10$ICG3hBwo0b8n2u1au3z/Eeyi6iD0r2xLnT5qMhiLC82avYSEi34yS', 'student', '2026-06-23 20:57:45.173482+00');
INSERT INTO "public"."users" VALUES (27, 'siswa25', '$2b$10$fJCzQhS/hZ9YWZfFSN3iYug24n7vqwQPJ1AYt5vBi3runB9l4ox1e', 'student', '2026-06-23 20:57:45.248095+00');
INSERT INTO "public"."users" VALUES (28, 'siswa26', '$2b$10$fjKdG78WwWLPrT5/NSmZjO2IR4G3vdHvGHzlAxtZgHBHrYqJjN/l2', 'student', '2026-06-23 20:57:45.325232+00');
INSERT INTO "public"."users" VALUES (29, 'siswa27', '$2b$10$UXCJTHZHNaHEkNZDa032HOhMIJZuKEZwNf3Dfd5chLkUi3eLoZsRi', 'student', '2026-06-23 20:57:45.399593+00');
INSERT INTO "public"."users" VALUES (30, 'siswa28', '$2b$10$8019N.dXioqFYVUTACLPVO8PIU/wDnT5HQ0QFB39MdHgh6E42cYbe', 'student', '2026-06-23 20:57:45.475528+00');
INSERT INTO "public"."users" VALUES (31, 'siswa29', '$2b$10$ji.dUN3rD34r0uVozCzx.usrMIdRAeNRS8W3sZTKwmFlKvkn07jMK', 'student', '2026-06-23 20:57:45.550837+00');
INSERT INTO "public"."users" VALUES (32, 'siswa30', '$2b$10$Pq/7q7nXRHmeU298NjmJuuZ5PTWMYK6pYjglVuYiBAnmW0bkbNdK6', 'student', '2026-06-23 20:57:45.625102+00');
INSERT INTO "public"."users" VALUES (33, 'siswa31', '$2b$10$HpMt49mOPJAjh5XWJa46GOdZB3H/h0CWHyIIdsUvWaoEgk19uVShu', 'student', '2026-06-23 20:57:45.698629+00');
INSERT INTO "public"."users" VALUES (34, 'siswa32', '$2b$10$ZfEeNur5RSOlBUolK.PKOecl8nyILyH/lF9YmzFDvlokhmXS7qJiy', 'student', '2026-06-23 20:57:45.774551+00');
INSERT INTO "public"."users" VALUES (35, 'siswa33', '$2b$10$fOMAyeBUlUBLVK5g8dlVuegLt54ts.6rNa8GfAKLzuAHS.rV0OhLm', 'student', '2026-06-23 20:57:45.853033+00');
INSERT INTO "public"."users" VALUES (36, 'siswa34', '$2b$10$YX2U4tHCkgrsld3uiqk/BOIR3Xro8DVWs/OL9X8.lEvjbrctpO8N2', 'student', '2026-06-23 20:57:45.930153+00');
INSERT INTO "public"."users" VALUES (37, 'siswa35', '$2b$10$Y9BZn1AUCNt/BII940GvY.PiSbySEmRR2u4GxLAfy8RPJYLLlzzkq', 'student', '2026-06-23 20:57:46.003456+00');
INSERT INTO "public"."users" VALUES (38, 'siswa36', '$2b$10$bePFpWl38g4OXKQpG/ok7uxEHg4ODRlEJjXI/MbJSnMRSdyjAS56e', 'student', '2026-06-23 20:57:46.101999+00');
INSERT INTO "public"."users" VALUES (39, 'siswa37', '$2b$10$X1QupGsRkvOlVaQInZSsQ.mTQlagR2NBDxP8jZTLdZWrsfIxjRR4C', 'student', '2026-06-23 20:57:46.178415+00');
INSERT INTO "public"."users" VALUES (40, 'siswa38', '$2b$10$3e562EOZbxQABGk1raWeQORjqOQPQVjv8cbuv.QVSyEQBDeW0zXeK', 'student', '2026-06-23 20:57:46.258148+00');
INSERT INTO "public"."users" VALUES (41, 'siswa39', '$2b$10$h8yxB2fjRVm9CJu81295i.dsRtAqFZQW5K.wc8kz381/O2TeZIqNq', 'student', '2026-06-23 20:57:46.335503+00');
INSERT INTO "public"."users" VALUES (42, 'siswa40', '$2b$10$nih.BIBTEDPq8T6u0XiIVOlE6qXyB6x3DDHVe/1gqKDg4QUgpprHa', 'student', '2026-06-23 20:57:46.41773+00');
INSERT INTO "public"."users" VALUES (43, 'siswa41', '$2b$10$cu2TqxmGwVfvMoh5gdJMruXgBjFrirhEUFuhb0Nb/MoIzsv/MhhK.', 'student', '2026-06-23 20:57:46.493681+00');
INSERT INTO "public"."users" VALUES (44, 'siswa42', '$2b$10$CwrbD5kojFSDt7Czx3b0HutAxfn/F01Ibvr9GbFGoZ06ueotpvyrO', 'student', '2026-06-23 20:57:46.570333+00');
INSERT INTO "public"."users" VALUES (45, 'siswa43', '$2b$10$Rve9QMMBrqwQQKU.wFhp9O2C6ieRn.V7wfZaRIJ5hm.PF4jLHW2/y', 'student', '2026-06-23 20:57:46.654516+00');
INSERT INTO "public"."users" VALUES (46, 'siswa44', '$2b$10$pqNSSv.LxwTNUhgHRUD.1u0e.4m.mUvDWPCjBIbOltcO7YZVoK7Ta', 'student', '2026-06-23 20:57:46.745315+00');
INSERT INTO "public"."users" VALUES (47, 'siswa45', '$2b$10$LJRrVGM.PQMPUroz3dMw1Oc8jI37Q.I3J6jp/1qqQAivOjo.WbcNq', 'student', '2026-06-23 20:57:46.826229+00');
INSERT INTO "public"."users" VALUES (48, 'siswa46', '$2b$10$GaFjWJ8FrYXwSqr0S4UvzuSaVE90/sMGEmRX.rwXeI0rw2g1Gb2RS', 'student', '2026-06-23 20:57:46.909517+00');
INSERT INTO "public"."users" VALUES (49, 'siswa47', '$2b$10$HT3Tz9Aq3WfMKoA8KAU/Luy.N.RNioaiGHr61zkfB10O5TTB.6FxC', 'student', '2026-06-23 20:57:46.988035+00');
INSERT INTO "public"."users" VALUES (50, 'siswa48', '$2b$10$8AYvx7TpM2B3bVmjZOF/qO/41SjLB5i8WG5sheCnGm/TJnTP02g1a', 'student', '2026-06-23 20:57:47.073812+00');
INSERT INTO "public"."users" VALUES (51, 'siswa49', '$2b$10$8TlVDyh7OLX8OdvjQlv.ZOitNEOotKOK/bJeeTDOgw/OrRiQLlU2O', 'student', '2026-06-23 20:57:47.154404+00');
INSERT INTO "public"."users" VALUES (52, 'siswa50', '$2b$10$8Tocg.pwVeL3iy0XfaC0W.Sf8PNPmDIPH7FW5WSK6pbXjn2UEXGMe', 'student', '2026-06-23 20:57:47.2338+00');
INSERT INTO "public"."users" VALUES (53, 'siswa51', '$2b$10$hghP3i9cQFibtYRnQtVl2uMAat.Lt2XP84aC.R22fgRjuNGo9j60q', 'student', '2026-06-23 20:57:47.311373+00');
INSERT INTO "public"."users" VALUES (54, 'siswa52', '$2b$10$OxTsa1Fcnkn1AkgnPrSKJuFmKd8ipTiJBP7rUojydB9ydUjLMIDea', 'student', '2026-06-23 20:57:47.387785+00');
INSERT INTO "public"."users" VALUES (55, 'siswa53', '$2b$10$gn/6EmfI./zfpK.urUVSD.6jGTInzhQ21dXLuPnu3OKyMeNKKK1o2', 'student', '2026-06-23 20:57:47.463282+00');
INSERT INTO "public"."users" VALUES (56, 'siswa54', '$2b$10$xe99O4hA3e834n198n6sTewAYvaQJVf82qnboEfciXTtSZ69aaZxC', 'student', '2026-06-23 20:57:47.539876+00');
INSERT INTO "public"."users" VALUES (57, 'siswa55', '$2b$10$G7Ib/cc11a5OgYff.tEpf.yXIitd0aHQnvxyZq7vDFv5E4mL93sJS', 'student', '2026-06-23 20:57:47.616058+00');
INSERT INTO "public"."users" VALUES (58, 'siswa56', '$2b$10$2Yg35ndVSaK0zhXPAS9X/u4GOSrjFpqEOdmr1QKJXISBfdnBTq.Va', 'student', '2026-06-23 20:57:47.689842+00');
INSERT INTO "public"."users" VALUES (59, 'siswa57', '$2b$10$GoM98lV7IK6hCwV8OKhVcOdxI.uYKF0JPNC2m.hCS3dH0HS8HF6EG', 'student', '2026-06-23 20:57:47.788279+00');
INSERT INTO "public"."users" VALUES (60, 'siswa58', '$2b$10$pac24kqRRamFrpasLdPQUuLGuQAnHB/xCtq/QTPr7L9GwAbbxaRFO', 'student', '2026-06-23 20:57:47.863459+00');
INSERT INTO "public"."users" VALUES (61, 'siswa59', '$2b$10$jJmo9D2CDmApNqfHYpIYieeU9MhbC1UOS.UrlqtSyiTQfENSw.QlC', 'student', '2026-06-23 20:57:47.93947+00');
INSERT INTO "public"."users" VALUES (62, 'siswa60', '$2b$10$9RCsjeYJ3GBR3fXv6RRJl.g7Mh3F2/PTPNs7JDo7CqAooe.oZBhoa', 'student', '2026-06-23 20:57:48.015081+00');
INSERT INTO "public"."users" VALUES (63, 'siswa61', '$2b$10$nSCZckNhgUGx62VZa1yFOe90gVoYIT7r2QslgYrodtT82lQ0En6XK', 'student', '2026-06-23 20:57:48.08953+00');
INSERT INTO "public"."users" VALUES (64, 'siswa62', '$2b$10$zC1NyrFm5DAMhJMLGORJjun77INjz5j3jklC5Unpy.jm95rpty4VK', 'student', '2026-06-23 20:57:48.165701+00');
INSERT INTO "public"."users" VALUES (65, 'siswa63', '$2b$10$mgNQBFAWh99HYwyi3xxW2.MGdqORw2jn5OmZymibSFmh0PXh55/Je', 'student', '2026-06-23 20:57:48.238988+00');
INSERT INTO "public"."users" VALUES (66, 'siswa64', '$2b$10$NxQCiTrOm4lB55zDDNvmVOmvZumpE8gFYDxrj6/SqAihRB4qCckJi', 'student', '2026-06-23 20:57:48.313376+00');
INSERT INTO "public"."users" VALUES (67, 'siswa65', '$2b$10$7Ia34.ck31RHQWw.yj4hP.7u6z7KsyEhOUe.rJaERK6Cx4M0kqG4q', 'student', '2026-06-23 20:57:48.388036+00');
INSERT INTO "public"."users" VALUES (68, 'siswa66', '$2b$10$lQ8eHtuM0id1dmCj.srCwedDjwA6Js9ytfZy/IQnVSRz4nsIkhDaC', 'student', '2026-06-23 20:57:48.46443+00');
INSERT INTO "public"."users" VALUES (69, 'siswa67', '$2b$10$jiDsZn/.Hjcjcs3WyTOJqe76bsXP2mYLi.nFh9n0M527jhhQN1KU6', 'student', '2026-06-23 20:57:48.539495+00');
INSERT INTO "public"."users" VALUES (70, 'siswa68', '$2b$10$Hqk2jm29JCAjaSz2wPF.9.GtFApvisYowSCK3348xfMKjLqL16gsG', 'student', '2026-06-23 20:57:48.61918+00');
INSERT INTO "public"."users" VALUES (71, 'siswa69', '$2b$10$f/0b3GllnsDb4M9N84nVqOZ6q9SfXM8m3B3dbv1f1Wjb4KsYCMTPS', 'student', '2026-06-23 20:57:48.693802+00');
INSERT INTO "public"."users" VALUES (72, 'siswa70', '$2b$10$IxBJi1H2Jw.FpMTjAhAomO9cwhjFYPlUlN7V9tnTvlmH64sGqwjBC', 'student', '2026-06-23 20:57:48.771985+00');
INSERT INTO "public"."users" VALUES (73, 'siswa71', '$2b$10$uv4EIKaar8T1OLXX28eiV.jkZLSfZgkPUVE1ONft2WAZnFc./5LuO', 'student', '2026-06-23 20:57:48.848255+00');
INSERT INTO "public"."users" VALUES (74, 'siswa72', '$2b$10$KZ3f27TmQf9AcCNUmXeBYe9NKli.ORHpTRDDAYW9GlDH5DKB5/bSy', 'student', '2026-06-23 20:57:48.923628+00');

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."jawaban_id_seq"
OWNED BY "public"."jawaban"."id";
SELECT setval('"public"."jawaban_id_seq"', 36, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."kuis_id_seq"
OWNED BY "public"."kuis"."id";
SELECT setval('"public"."kuis_id_seq"', 6, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."pengerjaan_section_id_seq"
OWNED BY "public"."pengerjaan_section"."id";
SELECT setval('"public"."pengerjaan_section_id_seq"', 29, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."penilaian_manual_id_seq"
OWNED BY "public"."penilaian_manual"."id";
SELECT setval('"public"."penilaian_manual_id_seq"', 3, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."section_id_seq"
OWNED BY "public"."section"."id";
SELECT setval('"public"."section_id_seq"', 15, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."siswa_id_seq"
OWNED BY "public"."siswa"."id";
SELECT setval('"public"."siswa_id_seq"', 7, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."soal_id_seq"
OWNED BY "public"."soal"."id";
SELECT setval('"public"."soal_id_seq"', 52, true);

-- ----------------------------
-- Alter sequences owned by
-- ----------------------------
ALTER SEQUENCE "public"."users_id_seq"
OWNED BY "public"."users"."id";
SELECT setval('"public"."users_id_seq"', 74, true);

-- ----------------------------
-- Uniques structure for table jawaban
-- ----------------------------
ALTER TABLE "public"."jawaban" ADD CONSTRAINT "jawaban_siswa_soal_unique" UNIQUE ("siswa_id", "soal_id");

-- ----------------------------
-- Primary Key structure for table jawaban
-- ----------------------------
ALTER TABLE "public"."jawaban" ADD CONSTRAINT "jawaban_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table kuis
-- ----------------------------
ALTER TABLE "public"."kuis" ADD CONSTRAINT "kuis_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table pengerjaan_section
-- ----------------------------
ALTER TABLE "public"."pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_siswa_section_unique" UNIQUE ("siswa_id", "section_id");

-- ----------------------------
-- Primary Key structure for table pengerjaan_section
-- ----------------------------
ALTER TABLE "public"."pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table penilaian_manual
-- ----------------------------
ALTER TABLE "public"."penilaian_manual" ADD CONSTRAINT "penilaian_manual_jawaban_id_unique" UNIQUE ("jawaban_id");

-- ----------------------------
-- Primary Key structure for table penilaian_manual
-- ----------------------------
ALTER TABLE "public"."penilaian_manual" ADD CONSTRAINT "penilaian_manual_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table section
-- ----------------------------
ALTER TABLE "public"."section" ADD CONSTRAINT "section_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table siswa
-- ----------------------------
ALTER TABLE "public"."siswa" ADD CONSTRAINT "siswa_user_id_unique" UNIQUE ("user_id");

-- ----------------------------
-- Primary Key structure for table siswa
-- ----------------------------
ALTER TABLE "public"."siswa" ADD CONSTRAINT "siswa_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Primary Key structure for table soal
-- ----------------------------
ALTER TABLE "public"."soal" ADD CONSTRAINT "soal_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Uniques structure for table users
-- ----------------------------
ALTER TABLE "public"."users" ADD CONSTRAINT "users_username_unique" UNIQUE ("username");

-- ----------------------------
-- Primary Key structure for table users
-- ----------------------------
ALTER TABLE "public"."users" ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- ----------------------------
-- Foreign Keys structure for table jawaban
-- ----------------------------
ALTER TABLE "public"."jawaban" ADD CONSTRAINT "jawaban_siswa_id_siswa_id_fk" FOREIGN KEY ("siswa_id") REFERENCES "public"."siswa" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
ALTER TABLE "public"."jawaban" ADD CONSTRAINT "jawaban_soal_id_soal_id_fk" FOREIGN KEY ("soal_id") REFERENCES "public"."soal" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table pengerjaan_section
-- ----------------------------
ALTER TABLE "public"."pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_section_id_section_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."section" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
ALTER TABLE "public"."pengerjaan_section" ADD CONSTRAINT "pengerjaan_section_siswa_id_siswa_id_fk" FOREIGN KEY ("siswa_id") REFERENCES "public"."siswa" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table penilaian_manual
-- ----------------------------
ALTER TABLE "public"."penilaian_manual" ADD CONSTRAINT "penilaian_manual_dinilai_oleh_user_id_users_id_fk" FOREIGN KEY ("dinilai_oleh_user_id") REFERENCES "public"."users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
ALTER TABLE "public"."penilaian_manual" ADD CONSTRAINT "penilaian_manual_jawaban_id_jawaban_id_fk" FOREIGN KEY ("jawaban_id") REFERENCES "public"."jawaban" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table section
-- ----------------------------
ALTER TABLE "public"."section" ADD CONSTRAINT "section_kuis_id_kuis_id_fk" FOREIGN KEY ("kuis_id") REFERENCES "public"."kuis" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table siswa
-- ----------------------------
ALTER TABLE "public"."siswa" ADD CONSTRAINT "siswa_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- ----------------------------
-- Foreign Keys structure for table soal
-- ----------------------------
ALTER TABLE "public"."soal" ADD CONSTRAINT "soal_section_id_section_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."section" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
