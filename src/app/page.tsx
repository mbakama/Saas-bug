import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,92,82,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,92,82,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <SiteHeader />

      <main>
        <section className="relative mx-auto grid min-h-[calc(100vh-5.5rem)] w-full max-w-6xl items-center gap-10 px-6 pb-16 pt-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 max-w-xl">
            <p className="animate-rise font-display text-5xl font-semibold leading-[0.95] tracking-tight text-[var(--brand-deep)] sm:text-6xl md:text-7xl">
              BugTrace
            </p>
            <h1 className="animate-rise-delay mt-5 max-w-lg text-2xl font-medium leading-snug text-[var(--ink)] sm:text-3xl">
              Capturez, priorisez et résolvez les bugs sans friction.
            </h1>
            <p className="animate-rise-late mt-5 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Le SaaS de suivi conçu pour les équipes produit qui veulent une
              file claire, des priorités partagées et un rythme de résolution
              constant.
            </p>
            <div className="animate-rise-late mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-primary">
                Créer mon espace
              </Link>
              <Link href="/pricing" className="btn-secondary">
                Voir les tarifs
              </Link>
            </div>
          </div>

          <div className="animate-drift relative hidden min-h-[420px] lg:block">
            <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(145deg,#0f5c52_0%,#1a7a6c_45%,#c9793a_100%)] opacity-90" />
            <div className="absolute inset-6 overflow-hidden rounded-[1.5rem] border border-white/20 bg-[#0a3f39]/90 p-6 text-white shadow-2xl backdrop-blur">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Espace produit
                  </p>
                  <p className="font-display text-2xl">File active</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                  12 ouverts
                </span>
              </div>
              <div className="space-y-3">
                {[
                  { id: "APP-42", title: "Crash au checkout mobile", p: "Critique" },
                  { id: "APP-41", title: "Filtre recherche hors sync", p: "Haute" },
                  { id: "APP-38", title: "Email de reset trop lent", p: "Moyenne" },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-white/90">
                        {item.id}
                      </p>
                      <span className="text-xs text-[#f6e3d4]">{item.p}</span>
                    </div>
                    <p className="mt-1 text-sm text-white/70">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="produit" className="mx-auto w-full max-w-6xl px-6 py-24">
          <h2 className="font-display max-w-2xl text-3xl font-semibold text-[var(--brand-deep)] sm:text-4xl">
            Une file unique pour toute l’équipe.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-[var(--muted)]">
            Projets, priorités et statuts dans un même flux — sans tableaux
            dispersés ni outils trop lourds.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Capture rapide",
                text: "Ouvrez un bug en quelques secondes avec priorité, projet et contexte.",
              },
              {
                title: "Priorisation claire",
                text: "Critique, haute, moyenne, basse — toute l’équipe voit la même urgence.",
              },
              {
                title: "Espaces multi-équipe",
                text: "Un workspace par organisation, des projets par produit.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[var(--muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-10 text-sm text-[var(--muted)]">
        <span className="font-display text-base text-[var(--brand)]">BugTrace</span>
        <span>© {new Date().getFullYear()} BugTrace</span>
      </footer>
    </div>
  );
}
