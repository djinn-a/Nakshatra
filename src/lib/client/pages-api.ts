import type { Page, PageSectionInstance, PageSummary, ThemePresetId } from "@/types";

export class ConflictResponseError extends Error {
  constructor(public readonly serverPage: Page) { super("Page was modified in another session."); }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (res.status === 204) return undefined as T;
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (res.status === 409 && data.serverPage) throw new ConflictResponseError(data.serverPage as Page);
  if (!res.ok) {
    const msg = typeof data.message === "string" ? data.message : typeof data.error === "string" ? data.error : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

const jsonHeaders = { "Content-Type": "application/json" };

export async function listPagesApi(projectId?: string): Promise<PageSummary[]> {
  const q = projectId ? `?projectId=${encodeURIComponent(projectId)}` : "";
  return (await requestJson<{ pages: PageSummary[] }>(`/api/pages${q}`)).pages;
}

export async function getPageApi(pageId: string): Promise<Page> {
  return (await requestJson<{ page: Page }>(`/api/pages/${pageId}`)).page;
}

export async function createPageApi(payload: { projectId?: string; name: string; themePresetId: ThemePresetId; presetId?: string; sections?: PageSectionInstance[] }): Promise<Page> {
  return (await requestJson<{ page: Page }>("/api/pages", { method: "POST", headers: jsonHeaders, body: JSON.stringify(payload) })).page;
}

export async function savePageApi(page: Page, expectedVersion: number): Promise<Page> {
  const body = JSON.stringify({ expectedVersion, name: page.name, description: page.description, themePresetId: page.themePresetId, sections: page.sections });
  return (await requestJson<{ page: Page }>(`/api/pages/${page.id}`, { method: "PUT", headers: jsonHeaders, body })).page;
}

export async function renamePageApi(pageId: string, name: string): Promise<Page> {
  return (await requestJson<{ page: Page }>(`/api/pages/${pageId}`, { method: "PATCH", headers: jsonHeaders, body: JSON.stringify({ name }) })).page;
}

export async function duplicatePageApi(pageId: string, name?: string): Promise<Page> {
  const body = JSON.stringify(name ? { name } : {});
  return (await requestJson<{ page: Page }>(`/api/pages/${pageId}/duplicate`, { method: "POST", headers: jsonHeaders, body })).page;
}

export async function deletePageApi(pageId: string): Promise<void> {
  await requestJson<void>(`/api/pages/${pageId}`, { method: "DELETE" });
}
