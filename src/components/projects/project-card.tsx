"use client";
// Single responsibility: Editorial Project card with live Frame-0 lead page cover & hover quick actions.
import Link from "next/link";
import { ArrowUpRight, FolderKanban, Layers, Pencil, Trash2 } from "lucide-react";
import type { ProjectSummary } from "@/types";
import { LiveSectionThumb } from "@/components/ui/live-section-thumb";

interface Props { project: ProjectSummary; onRename: (p: ProjectSummary) => void; onDelete: (p: ProjectSummary) => void; }

export function ProjectCard({ project, onRename, onDelete }: Props) {
  const updated = new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const href = `/projects/${project.id}`;
  return (
    <article className="ns-panel-in group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#100e1c]/85 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:shadow-[0_18px_48px_rgba(124,58,237,0.16)]">
      <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#08070f]">
        <div className="flex h-6 items-center justify-between border-b border-white/[0.06] bg-[#0c0a16] px-2.5">
          <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-white/20" /><span className="h-1.5 w-1.5 rounded-full bg-white/15" /><span className="h-1.5 w-1.5 rounded-full bg-white/10" /></div>
          <span className="text-[9px] font-medium text-zinc-500">{project.pageCount} {project.pageCount === 1 ? "page" : "pages"}</span>
        </div>
        {project.leadSection ? (
          <LiveSectionThumb sectionTypeId={project.leadSection.sectionTypeId} variantId={project.leadSection.variantId} themePresetId={project.leadThemePresetId ?? "midnight-dark"} surface={project.leadSection.surface} config={project.leadSection.config} className="aspect-[16/10] w-full" />
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.16),transparent_65%)] text-zinc-500"><FolderKanban className="h-6 w-6 text-violet-400/60" /><span className="text-[11px]">No composed pages yet</span></div>
        )}
        <Link href={href} aria-label={`Open ${project.name}`} className="absolute inset-0 z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#100e1c] via-[#100e1c]/40 to-transparent" />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 inline-flex items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-600/90 px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100">Open<ArrowUpRight className="h-3 w-3" /></span>
      </div>
      <Link href={href} className="block px-4 pt-3.5">
        <h2 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-violet-200">{project.name}</h2>
        <p className="mt-1 line-clamp-1 text-xs text-zinc-400">{project.description || "Multi-page UI composition workspace"}</p>
      </Link>
      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5 text-[11px] text-zinc-400">
        <div className="flex items-center gap-2"><span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] px-2 py-0.5"><Layers className="h-3 w-3 text-violet-300" />{project.totalSections ?? 0}</span><span className="text-zinc-500">{updated}</span></div>
        <div className="flex items-center gap-0.5">
          <button type="button" onClick={() => onRename(project)} title="Rename project" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><Pencil className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => onDelete(project)} title="Delete project" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </article>
  );
}