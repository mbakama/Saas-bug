import Link from "next/link";
import { auth } from "@/lib/auth";

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="font-display text-2xl font-semibold text-[var(--brand-deep)]">
        BugTrace
      </Link>
      <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--ink-soft)] md:flex">
        <Link href="/#produit" className="hover:text-[var(--brand)]">
          Produit
        </Link>
        <Link href="/pricing" className="hover:text-[var(--brand)]">
          Tarifs
        </Link>
      </nav>
      <div className="flex items-center gap-3">
        {session?.user ? (
          <Link href="/dashboard" className="btn-primary !px-4 !py-2 text-sm">
            Tableau de bord
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[var(--ink-soft)] hover:text-[var(--brand)] sm:inline"
            >
              Connexion
            </Link>
            <Link href="/register" className="btn-primary !px-4 !py-2 text-sm">
              Commencer
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
