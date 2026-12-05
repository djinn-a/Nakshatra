"use client";
// Single responsibility: Context flagging when a page renders inside the persistent (workspace) layout chrome.

import { createContext, useContext } from "react";

interface WorkspaceChromeCtx {
  inPersistentLayout: boolean;
  openMcp: () => void;
}

export const WorkspaceChromeContext = createContext<WorkspaceChromeCtx>({
  inPersistentLayout: false,
  openMcp: () => {},
});

export function useWorkspaceChrome() {
  return useContext(WorkspaceChromeContext);
}
