import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/actions/auth";
import { prisma } from "@/lib/prisma";
import { BugStatusForm } from "@/components/dashboard-forms";
import { PriorityBadge, StatusBadge } from "@/components/badges";

type Props = {
  params: Promise<{ bugId: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { bugId } = await params;
  const bug = await prisma.bug.findUnique({
    where: { id: bugId },
    include: { project: true },
  });
  if (!bug) return { title: "Bug" };
  return { title: `${bug.project.key}-${bug.number}` };
}

export default async function BugPage({ params }: Props) {
  const user = await requireUser();
  const { bugId } = await params;

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: user.id! },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) notFound();

  const bug = await prisma.bug.findFirst({
    where: {
      id: bugId,
      project: { workspaceId: membership.workspaceId },
    },
    include: {
      project: true,
      reporter: true,
      assignee: true,
    },
  });

  if (!bug) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <Link
          href={`/dashboard/projects/${bug.projectId}`}
          className="text-sm font-semibold text-[var(--brand)]"
        >
          ← {bug.project.name}
        </Link>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          {bug.project.key}-{bug.number}
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--brand-deep)] sm:text-4xl">
          {bug.title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-2">
          <PriorityBadge priority={bug.priority} />
          <StatusBadge status={bug.status} />
        </div>
      </div>

      <section className="rounded-[1.25rem] border border-[var(--line)] bg-white/80 p-6">
        <h2 className="font-display text-lg font-semibold">Description</h2>
        <p className="mt-3 whitespace-pre-wrap leading-relaxed text-[var(--ink-soft)]">
          {bug.description || "Aucune description fournie."}
        </p>
      </section>

      <section className="rounded-[1.25rem] border border-[var(--line)] bg-white/80 p-6">
        <h2 className="font-display mb-4 text-lg font-semibold">Workflow</h2>
        <BugStatusForm bugId={bug.id} currentStatus={bug.status} />
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[var(--muted)]">Signalé par</dt>
            <dd className="font-medium">{bug.reporter.name}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Assigné à</dt>
            <dd className="font-medium">{bug.assignee?.name ?? "Non assigné"}</dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Créé le</dt>
            <dd className="font-medium">
              {bug.createdAt.toLocaleDateString("fr-FR")}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--muted)]">Mis à jour</dt>
            <dd className="font-medium">
              {bug.updatedAt.toLocaleDateString("fr-FR")}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
