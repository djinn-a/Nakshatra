import { promises as fs } from "node:fs";
import path from "node:path";
import { emptyLocalDb, localDbSchema, type LocalDbData } from "./local-db-schema";

const RETRY_CODES = new Set(["EPERM", "EBUSY", "EACCES"]);

async function renameWithRetry(src: string, dest: string): Promise<void> {
  for (let i = 0; i < 3; i++) {
    try { await fs.rename(src, dest); return; } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (!code || !RETRY_CODES.has(code) || i === 2) throw err;
      await new Promise((r) => setTimeout(r, 35 * (i + 1)));
    }
  }
}

async function tryParseFile(filePath: string): Promise<LocalDbData | null> {
  try { return localDbSchema.parse(JSON.parse(await fs.readFile(filePath, "utf8"))); }
  catch { return null; }
}

export async function readAtomicDb(dbPath: string): Promise<LocalDbData> {
  const main = await tryParseFile(dbPath);
  if (main) return main;
  const backup = await tryParseFile(`${dbPath}.bak`);
  if (backup) {
    await writeAtomicDb(dbPath, backup);
    return backup;
  }
  return emptyLocalDb();
}

export async function writeAtomicDb(dbPath: string, data: LocalDbData): Promise<void> {
  const validated = localDbSchema.parse(data);
  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  const tmpPath = `${dbPath}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(validated, null, 2), "utf8");
  try { await fs.copyFile(dbPath, `${dbPath}.bak`); } catch { /* first write */ }
  await renameWithRetry(tmpPath, dbPath);
}
