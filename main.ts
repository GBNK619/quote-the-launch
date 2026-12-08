import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const sourcePath = join(repoRoot, "POST.json");
const targetPath = join(outputDir, "POST.json");

const raw = readFileSync(sourcePath, "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  throw new Error("POST.json is not valid JSON");
}
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !("url" in parsed) ||
  typeof (parsed as { url: unknown }).url !== "string" ||
  !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(
    (parsed as { url: string }).url,
  )
) {
  throw new Error(
    "POST.json must contain a url shaped like https://x.com/<handle>/status/<digits>",
  );
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
