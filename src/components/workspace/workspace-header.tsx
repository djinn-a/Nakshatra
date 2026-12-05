"use client";

import Link from "next/link";
import { ArrowLeft, FolderKanban } from "lucide-react";
import type { Project } from "@/types";

export function WorkspaceHeader({ project }: { project: Project }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4 sm:mb-7 sm:gap-4 sm:pb-5">
      <div className="flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3">
        <Link href="/" className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-violet-400/35 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />Projects
        </Link>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-violet-300 sm:h-10 sm:w-10">
          <FolderKanban className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">{project.name}</h1>
          <p className="truncate text-xs text-zinc-400">{project.description || "Project pages & compositions"}</p>
        </div>
      </div>
    </div>
  );
}
