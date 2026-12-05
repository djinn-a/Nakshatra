import type { ReactNode } from "react";
import { requireAuthUser } from "@/lib/auth";
import { WorkspaceLayoutShell } from "@/components/shell/workspace-layout-shell";

export default async function WorkspaceGroupLayout({ children }: { children: ReactNode }) {
  const user = await requireAuthUser();
  return <WorkspaceLayoutShell userEmail={user.email}>{children}</WorkspaceLayoutShell>;
}
