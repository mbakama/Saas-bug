import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata = { title: "Tarifs" };

const plans = [
  {
    name: "Solo",
    price: "0 €",
    detail: "Pour démarrer et valider le flux",
    features: ["1 espace", "2 projets", "Bugs illimités"],
  },
  {
    name: "Équipe",
    price: "29 €",
    detail: "Pour les squads produit / QA",
    features: ["Membres illimités", "Projets illimités", "Priorités partagées"],
    highlight: true,
  },
  {
    name: "Scale",
    price: "79 €",
    detail: "Pour plusieurs produits",
    features: ["Multi-espaces", "Export CSV", "Support prioritaire"],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-6 py-16">
        <h1 className="font-display text-4xl font-semibold text-[var(--brand-deep)] sm:text-5xl">
          BugTrace
        </h1>
        <p className="mt-3 max-w-xl text-xl text-[var(--ink)]">
          Des tarifs simples, alignés sur la taille de votre équipe.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[1.5rem] border p-6 ${
                plan.highlight
                  ? "border-[var(--brand)] bg-white shadow-[0_20px_50px_rgba(15,92,82,0.12)]"
                  : "border-[var(--line)] bg-white/70"
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                {plan.name}
              </p>
              <p className="font-display mt-3 text-4xl font-semibold text-[var(--ink)]">
                {plan.price}
                <span className="text-base font-medium text-[var(--muted)]">
                  {" "}
                  / mois
                </span>
              </p>
              <p className="mt-2 text-[var(--muted)]">{plan.detail}</p>
              <ul className="mt-6 space-y-2 text-sm text-[var(--ink-soft)]">
                {plan.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <Link href="/register" className="btn-primary mt-8 w-full">
                Commencer
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
