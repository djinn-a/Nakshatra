import type { Page } from "./page";

export class VersionConflictError extends Error {
  readonly code = "VERSION_CONFLICT" as const;

  constructor(public readonly serverPage: Page) {
    super(`Page ${serverPage.id} conflict: server is at v${serverPage.version}`);
    this.name = "VersionConflictError";
  }
}
