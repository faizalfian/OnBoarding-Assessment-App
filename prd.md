# PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Project Name:** Generic CBT & Survey Engine (Vocational High School Assessment System)
**Document Version:** 1.0 (Final Architecture)
**Target Deployment:** Local Server (Ubuntu Intranet) via Docker Container

## 1. Executive Summary & Objective
This project aims to build a Computer Based Test (CBT) and survey engine that is 100% generic and highly flexible. The application is specifically designed to facilitate centralized examinations without relying on hardcoded formulas for specific vocational majors within its source code.

The primary objective of this initial release is to facilitate the assessment process of 72 students simultaneously and stably over a local network. The application acts purely as a robust data collection engine (recording answers, handling timers, preventing data loss) and exports the results in a horizontal CSV format, so that complex calculations can be processed separately using a spreadsheet.

---

## 2. Architecture & Tech Stack
* **Framework:** Next.js (App Router) utilizing React Server Components and Server Actions.
* **Styling & UI Components:** Tailwind CSS and shadcn/ui (for lightweight, consistent, and interactive interfaces like Toasts, Radio Groups, and Dialogs).
* **Database Engine:** PostgreSQL.
* **ORM (Object-Relational Mapping):** Drizzle ORM.
* **Infrastructure Management:** Docker.

---

## 3. Actors & Roles
1.  **Admin / Proctor (Teacher):** Has access to the Content Management System (CMS) to manage quiz structures, perform manual grading on essay answers, and export assessment data.
2.  **Student:** The end-user of the CBT interface who logs in with specific credentials to fill out demographic data and complete timed, locked quiz sessions.

---

## 4. Core Features Specification

### 4.1. Authentication & Student Profile Module
* **Secure Login:** Utilizes `username` and `password` synchronized within the `users` table.
* **Demographic Onboarding:** Upon initial login, students are directed to complete their profile (Religion, Sub-district/Kecamatan, Transportation, Career Preference, and Laptop Ownership) which is stored in the `siswa` table.

### 4.2. "Section" Based Quiz Engine (Core Generic Engine)
Quiz structures are not directly attached to questions; instead, they are wrapped by a **Section** entity. Admins structure exams by adding sections that govern the behavior of the entire interface and grading mode within them.

**Section Types (`tipeSection`):**
* `pilgan` (Multiple Choice): Standard multiple-choice. (UI: shadcn *Radio Group*).
* `klasifikasi` (Classification): Multiple choice for surveys/profiling. The system records the answer without grading it as true/false.
* `essai` (Essay): Free text input. (UI: shadcn *Textarea*).
* `opsi_beralasan` (Reasoned Option): Hybrid format. The UI displays choice options alongside a text box for the reason. Answers are saved to the database as a JSON object `{"pilihan": "...", "alasan": "..."}`.
* `tugas_fisik` (Physical Task): Offline task mode (e.g., drawing on paper). The UI hides the question and only displays large instructions and a confirmation button *"I Have Submitted the Answer Sheet"*. The system records the exact string `"TERKONFIRMASI_SUBMIT"`.

**Additional Section Controllers:**
* **Server Validation Timer:** The `durasiMenit` column sets the countdown. Time limit validation is strictly handled on the API side (Server Actions), rejecting any submissions that exceed the tolerance limit.
* **Grading Mode (`modeKoreksi`):**
    * `otomatis` (Automatic): Answers are matched with `kunciJawaban` (Answer Key) and assigned values based on the `bobotSkor` (Score Weight) of each question.
    * `manual`: Answers (*essay* and *reasons*) are forwarded to the Admin's Manual Grading Dashboard.

### 4.3. Stability & Zero Data Loss (Concurrency Management)
Given the infrastructure runs on a local server for many simultaneous users, the following mechanisms are mandatory:
* **Background Auto-Save:** Every answer input is silently saved in the background.
* **Debouncing Mechanism:** The save API is only triggered when the student stops typing/interacting for 2.5 to 3 seconds. This prevents a self-inflicted DDoS on the PostgreSQL database.
* **Drizzle Upsert:** Saving answers uses the `onConflictDoUpdate` operation for maximum database performance without needing prior `SELECT` operations.
* **Subtle Feedback:** Uses shadcn/ui *Toast* features at the corner of the screen (glowing green for "Saved", red for "Connection Lost") so students do not panic if the intranet encounters connectivity issues.

### 4.4. Manual Grading Dashboard
* An admin dashboard page to review qualitative data.
* Displays `isiJawaban` (Answer Content) data from `essai` section types and the "reason" column from `opsi_beralasan` types.
* Teachers can assign direct scores (scale 1-4 or dropdown orientation labels) which are saved in the `penilaian_manual` table.

### 4.5. CSV Extractor (Calculation Handoff)
* A single-button feature in the admin dashboard to export comprehensive assessment data.
* **Format:** Flat Horizontal CSV. Each row represents one student.
* **Column Structure:** `[Student ID]`, `[Demographic Data...]`, `[Total Auto Score Section X]`, `[Classification Answer Tally Section Y]`, `[Manual Score Section Z]`.
* This neatly structured raw data is ready to be pasted directly into spreadsheet applications for further specific formula processing.

---

## 5. Database Schema (Data Model Overview)
Database relations isolate analytical data from operational data.

1.  **`users`**: Auth entity (`username`, `password`, `role`).
2.  **`siswa`**: Profile entity (`userId` FK, origin school, laptop ownership, etc.).
3.  **`kuis`**: Main grouping entity for active quizzes.
4.  **`section`**: UI/Scoring logic controller (`kuisId` FK, `tipeSection`, `modeKoreksi`, `durasiMenit`).
5.  **`soal`**: Text storage entity (`sectionId` FK, `pertanyaan` (Question), `opsiJawaban` JSONB, `kunciJawaban`, `bobotSkor`).
6.  **`jawaban`**: Student raw data container (`siswaId` FK, `soalId` FK, `isiJawaban` text/JSONB, `skorOtomatis`).
7.  **`penilaian_manual`**: Special isolation table to hold teacher observation/essay scores (scale 1-4, orientation).

---

## 6. Non-Functional Requirements & Execution Environment
* **Docker Containerization:** The application along with PostgreSQL must be wrapped with a `docker-compose.yml` configured to limit memory consumption and optimize local database connection pooling.
* **Interface Responsiveness:** Although the majority of tasks are done on school PCs, the Tailwind CSS interface must be responsive down to minimum tablet or mobile screen sizes.

---

## 7. Technical Debt Protocol
* **Removal of Specific Recap Tables:** The decision to remove final calculation tables (like `fitRpl`, `fitGim`) is a conscious step to maintain the purity of the generic system. All cross-section calculations are moved to an external domain (CSV + Spreadsheet).
* **JSON Parsing:** The conversion of strings to JSON for the `opsi_beralasan` feature is handled at the Node.js level or by using PostgreSQL's `jsonb` column type to maintain data integrity without burdening interface routing.