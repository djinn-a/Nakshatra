"use client";
// Single responsibility: Persistent Workspace layout chrome (NavRail + Backdrop + MobileNav) that never unmounts on tab clicks.

import { useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { McpConnectModal } from "@/components/mcp/mcp-connect-modal";
import { AppNavRail, type NavActiveKey } from "./app-nav-rail";
import { EclipseBackdrop } from "./eclipse-backdrop";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { WorkspaceChromeContext } from "./workspace-chrome-context";

function resolveActiveNav(pathname: string): NavActiveKey {
  if (pathname.startsWith("/library")) return "library";
  if (pathname.startsWith("/templates")) return "templates";
  return "projects";
}

export function WorkspaceLayoutShell({ userEmail, children }: { userEmail: string; children: ReactNode }) {
  const pathname = usePathname();
  const activeNav = resolveActiveNav(pathname);
  const [collapsed, setCollapsed] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const ctx = useMemo(() => ({ inPersistentLayout: true, openMcp: () => setMcpOpen(true) }), []);

  return (
    <WorkspaceChromeContext.Provider value={ctx}>
      <div className="relative flex h-dvh flex-col overflow-hidden bg-[#07060d] text-white">
        <EclipseBackdrop />
        <div className="relative z-10 flex min-h-0 flex-1 overflow-hidden">
          <div className="hidden sm:flex">
            <AppNavRail active={activeNav} collapsed={collapsed} userEmail={userEmail} onToggleCollapse={() => setCollapsed((v) => !v)} onSettingsClick={() => setMcpOpen(true)} />
          </div>
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">{children}</div>
        </div>
        <MobileBottomNav active={activeNav} onSettingsClick={() => setMcpOpen(true)} />
        <McpConnectModal open={mcpOpen} onClose={() => setMcpOpen(false)} />
      </div>
    </WorkspaceChromeContext.Provider>
  );
}
