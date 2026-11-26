import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const text = "My grandfather told me never to take criticism from someone you wouldn't go to for advice, and it saved me twenty years of useless stress.";
if ([...text].length < 1 || [...text].length > 200 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be 1 to 200 characters on a single line");
}
const scriptDirectory = fileURLToPath(new URL(".", import.meta.url));
const outputDirectory = resolve(scriptDirectory, process.env.MAKEFUN_OUTPUT_DIR || "/output");
const outputPath = resolve(outputDirectory, "entry.txt");
const expected = Buffer.from(text + "\n", "utf8");
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputPath, expected);
if (!readFileSync(outputPath).equals(expected)) {
  throw new Error("Written entry does not match the expected bytes");
}
