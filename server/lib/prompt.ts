import fs from "fs/promises";
import path from "path";

/**
 * Loads the master prompt file from prompts/master_prompt.md
 */
export async function loadMasterPrompt(): Promise<string> {
  const p = path.join(process.cwd(), "prompts", "master_prompt.md");
  return fs.readFile(p, "utf-8");
}

/**
 * Loads the golden sample file from samples/yt_short_90sec.sample.md
 */
export async function loadGoldenSample(): Promise<string> {
  const p = path.join(process.cwd(), "samples", "yt_short_90sec.sample.md");
  return fs.readFile(p, "utf-8");
}
