import Link from "next/link";
import { RegisterForm } from "@/components/auth-forms";

export const metadata = { title: "Créer un compte" };

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-12">
      <Link href="/" className="font-display mb-8 text-3xl font-semibold text-[var(--brand-deep)]">
        BugTrace
      </Link>
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        Créer votre espace
      </h1>
      <p className="mt-2 mb-8 text-[var(--muted)]">
        Un workspace, un projet de démarrage, et vous êtes opérationnel.
      </p>
      <RegisterForm />
    </div>
  );
}
