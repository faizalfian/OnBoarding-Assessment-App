export type CsvParsedRow = {
  username: string;
  namaLengkap: string;
  password: string;
  lineNumber: number;
};

export type CsvParseResult = {
  rows: CsvParsedRow[];
  errors: { lineNumber: number; message: string }[];
};

const EXPECTED_HEADER = ["username", "name", "password"];

export function parseUserCsv(content: string): CsvParseResult {
  const lines = content.split(/\r\n|\n|\r/);
  const rows: CsvParsedRow[] = [];
  const errors: CsvParseResult["errors"] = [];

  let startIdx = 0;
  if (lines.length > 0) {
    const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
    if (header.join(",") === EXPECTED_HEADER.join(",")) {
      startIdx = 1;
    }
  }

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const parts = line.split(",").map((p) => p.trim());
    const lineNumber = i + 1;
    if (parts.length !== 3) {
      errors.push({ lineNumber, message: `Expected 3 columns, got ${parts.length}` });
      continue;
    }

    const [username, namaLengkap, password] = parts;
    rows.push({ username, namaLengkap, password, lineNumber });
  }

  return { rows, errors };
}
