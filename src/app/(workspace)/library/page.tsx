import { Suspense } from "react";
import { LibraryShowroomShell } from "@/components/library/showroom/library-showroom-shell";

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-[#07060d] text-xs text-zinc-500">Loading Section Library...</div>}>
      <LibraryShowroomShell initialProjects={[]} userEmail="" />
    </Suspense>
  );
}
