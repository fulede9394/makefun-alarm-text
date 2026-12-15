// The alarm clock, texting at 5 a.m. It did not choose this job either.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const alarm = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 140,
  text:
    "It's 5 a.m. You asked me to be the responsible one, so here I am, watching you negotiate with a blanket.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("text must not be empty");
  if (!trimmed.endsWith(".")) throw new Error("text must end with a period");
  if ([...trimmed].length > cap) throw new Error(`text exceeds ${cap} characters`);
  return trimmed;
}

// The blanket is winning on points.
async function buzz(): Promise<void> {
  const text = validate(alarm.text, alarm.cap);
  await mkdir(alarm.outDir, { recursive: true });
  await writeFile(join(alarm.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await buzz();
