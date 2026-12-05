import type { PagePresetItem, StudioTemplate, ThemePresetId } from "@/types";

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message ?? data?.error?.message ?? `Request failed (${res.status})`);
  return data as T;
}

export async function createTemplateApi(payload: {
  name: string;
  description?: string;
  themePresetId: ThemePresetId;
  items: PagePresetItem[];
}): Promise<StudioTemplate> {
  const res = await fetch("/api/templates", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return (await parseJson<{ template: StudioTemplate }>(res)).template;
}

export async function deleteTemplateApi(templateId: string): Promise<void> {
  const res = await fetch(`/api/templates/${templateId}`, { method: "DELETE" });
  await parseJson<{ ok: true }>(res);
}

