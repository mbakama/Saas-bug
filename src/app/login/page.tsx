import Link from "next/link";
import { LoginForm } from "@/components/auth-forms";

export const metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-12">
      <Link href="/" className="font-display mb-8 text-3xl font-semibold text-[var(--brand-deep)]">
        BugTrace
      </Link>
      <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
        Bon retour
      </h1>
      <p className="mt-2 mb-8 text-[var(--muted)]">
        Connectez-vous pour retrouver votre file de bugs.
      </p>
      <LoginForm />
    </div>
  );
}
