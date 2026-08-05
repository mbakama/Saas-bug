import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";

export function DashboardNav({
  userName,
  workspaceName,
}: {
  userName: string;
  workspaceName: string;
}) {
  return (
    <aside className="flex w-full flex-col justify-between border-b border-[var(--line)] bg-white/70 px-5 py-5 backdrop-blur md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div>
        <Link href="/" className="font-display text-2xl font-semibold text-[var(--brand-deep)]">
          BugTrace
        </Link>
        <p className="mt-2 text-sm text-[var(--muted)]">{workspaceName}</p>
        <nav className="mt-8 flex gap-2 md:flex-col">
          <Link
            href="/dashboard"
            className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--hero-mist)]"
          >
            Vue d’ensemble
          </Link>
          <Link
            href="/dashboard/projects/new"
            className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--hero-mist)]"
          >
            Nouveau projet
          </Link>
        </nav>
      </div>
      <div className="mt-6 flex items-center justify-between gap-3 md:mt-10 md:flex-col md:items-stretch">
        <p className="text-sm font-medium text-[var(--ink-soft)]">{userName}</p>
        <form action={logoutAction}>
          <button type="submit" className="btn-secondary !px-3 !py-2 text-sm w-full">
            Déconnexion
          </button>
        </form>
      </div>
    </aside>
  );
}
