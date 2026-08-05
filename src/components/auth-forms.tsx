"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  loginAction,
  registerAction,
  type ActionState,
} from "@/lib/actions/auth";

const initial: ActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="field"
          placeholder="vous@entreprise.com"
        />
      </div>
      <div>
        <label className="label" htmlFor="password">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          className="field"
          placeholder="••••••••"
        />
      </div>
      {state.error ? (
        <p className="rounded-xl bg-[#fdeceb] px-3 py-2 text-sm text-[#a1281f]">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary w-full" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
      </button>
      <p className="text-center text-sm text-[var(--muted)]">
        Pas encore de compte ?{" "}
        <Link href="/register" className="font-semibold text-[var(--brand)]">
          Créer un espace
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initial);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="label" htmlFor="name">
          Votre nom
        </label>
        <input id="name" name="name" required className="field" placeholder="Alex Martin" />
      </div>
      <div>
        <label className="label" htmlFor="workspaceName">
          Nom de l’espace
        </label>
        <input
          id="workspaceName"
          name="workspaceName"
          required
          className="field"
          placeholder="Acme Product"
        />
      </div>
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="field"
          placeholder="vous@entreprise.com"
        />
      </div>
      <div>
        <label className="label" htmlFor="password">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          className="field"
          placeholder="Au moins 6 caractères"
        />
      </div>
      {state.error ? (
        <p className="rounded-xl bg-[#fdeceb] px-3 py-2 text-sm text-[#a1281f]">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary w-full" disabled={pending}>
        {pending ? "Création…" : "Lancer BugTrace"}
      </button>
      <p className="text-center text-sm text-[var(--muted)]">
        Déjà inscrit ?{" "}
        <Link href="/login" className="font-semibold text-[var(--brand)]">
          Se connecter
        </Link>
      </p>
    </form>
  );
}
