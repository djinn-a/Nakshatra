import Link from "next/link";

export default function PageNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold text-white">Page not found</h1>
      <p className="text-sm text-zinc-400">This page does not exist or belongs to another workspace.</p>
      <Link href="/" className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
        Back to Workspace
      </Link>
    </main>
  );
}
