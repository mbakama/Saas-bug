"use client";

import { useActionState } from "react";
import {
  createBugAction,
  createProjectAction,
} from "@/lib/actions/bugs";
import type { ActionState } from "@/lib/actions/auth";
import { BUG_PRIORITIES, BUG_STATUSES } from "@/lib/constants";
import { updateBugStatusAction } from "@/lib/actions/bugs";

const initial: ActionState = {};

export function CreateProjectForm() {
  const [state, action, pending] = useActionState(createProjectAction, initial);

  return (
    <form action={action} className="mx-auto max-w-lg space-y-4">
      <div>
        <label className="label" htmlFor="name">
          Nom du projet
        </label>
        <input id="name" name="name" required className="field" placeholder="Application web" />
      </div>
      <div>
        <label className="label" htmlFor="key">
          Clé (2-6 lettres)
        </label>
        <input
          id="key"
          name="key"
          required
          className="field uppercase"
          placeholder="APP"
          maxLength={6}
        />
      </div>
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="field"
          placeholder="Contexte du produit…"
        />
      </div>
      {state.error ? (
        <p className="rounded-xl bg-[#fdeceb] px-3 py-2 text-sm text-[#a1281f]">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? "Création…" : "Créer le projet"}
      </button>
    </form>
  );
}

export function CreateBugForm({ projectId }: { projectId: string }) {
  const [state, action, pending] = useActionState(createBugAction, initial);

  return (
    <form action={action} className="space-y-4 rounded-[1.25rem] border border-[var(--line)] bg-white/80 p-5">
      <input type="hidden" name="projectId" value={projectId} />
      <h3 className="font-display text-xl font-semibold">Nouveau bug</h3>
      <div>
        <label className="label" htmlFor="title">
          Titre
        </label>
        <input id="title" name="title" required className="field" placeholder="Crash au login" />
      </div>
      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="field"
          placeholder="Étapes pour reproduire…"
        />
      </div>
      <div>
        <label className="label" htmlFor="priority">
          Priorité
        </label>
        <select id="priority" name="priority" className="field" defaultValue="MEDIUM">
          {BUG_PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
      {state.error ? (
        <p className="rounded-xl bg-[#fdeceb] px-3 py-2 text-sm text-[#a1281f]">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? "Enregistrement…" : "Créer le bug"}
      </button>
    </form>
  );
}

export function BugStatusForm({
  bugId,
  currentStatus,
}: {
  bugId: string;
  currentStatus: string;
}) {
  return (
    <form action={updateBugStatusAction} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="bugId" value={bugId} />
      <div className="min-w-[180px] flex-1">
        <label className="label" htmlFor="status">
          Statut
        </label>
        <select
          id="status"
          name="status"
          className="field"
          defaultValue={currentStatus}
        >
          {BUG_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-secondary !py-3">
        Mettre à jour
      </button>
    </form>
  );
}
