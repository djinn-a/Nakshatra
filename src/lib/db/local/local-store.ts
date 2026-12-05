import path from "node:path";
import { getLocalDataDir } from "@/lib/env/runtime-mode";
import { AsyncMutex } from "./async-mutex";
import { readAtomicDb, writeAtomicDb } from "./atomic-file-io";
import type { LocalDbData } from "./local-db-schema";

const mutex = new AsyncMutex();

export function getLocalDbPath(): string {
  return path.join(getLocalDataDir(), "db.json");
}

export async function readLocalDb(): Promise<LocalDbData> {
  return mutex.runExclusive(() => readAtomicDb(getLocalDbPath()));
}

export async function mutateLocalDb<T>(
  mutator: (db: LocalDbData) => T | Promise<T>,
): Promise<T> {
  return mutex.runExclusive(async () => {
    const dbPath = getLocalDbPath();
    const db = await readAtomicDb(dbPath);
    const result = await mutator(db);
    await writeAtomicDb(dbPath, db);
    return result;
  });
}
