import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/actions/auth";
import { prisma } from "@/lib/prisma";
import { CreateBugForm } from "@/components/dashboard-forms";
import { PriorityBadge, StatusBadge } from "@/components/badges";

type Props = {
  params: Promise<{ projectId: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { projectId } = await params;
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  return { title: project?.name ?? "Projet" };
}

export default async function ProjectPage({ params }: Props) {
  const user = await requireUser();
  const { projectId } = await params;

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: user.id! },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) notFound();

  const project = await prisma.project.findFirst({
    where: { id: projectId, workspaceId: membership.workspaceId },
    include: {
      bugs: {
        orderBy: [{ status: "asc" }, { updatedAt: "desc" }],
        include: { reporter: true },
      },
    },
  });

  if (!project) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/dashboard" className="text-sm font-semibold text-[var(--brand)]">
          ← Retour
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-semibold text-[var(--brand-deep)]">
            {project.name}
          </h1>
          <span className="badge badge-medium">{project.key}</span>
        </div>
        <p className="mt-2 max-w-2xl text-[var(--muted)]">
          {project.description || "Aucune description"}
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-white/80">
          <div className="border-b border-[var(--line)] px-5 py-4">
            <h2 className="font-display text-xl font-semibold">Bugs</h2>
          </div>
          {project.bugs.length === 0 ? (
            <p className="p-6 text-[var(--muted)]">Aucun bug dans ce projet.</p>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {project.bugs.map((bug) => (
                <li key={bug.id}>
                  <Link
                    href={`/dashboard/bugs/${bug.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--hero-mist)]/40"
                  >
                    <div>
                      <p className="font-semibold">
                        {project.key}-{bug.number} · {bug.title}
                      </p>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        Signalé par {bug.reporter.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <PriorityBadge priority={bug.priority} />
                      <StatusBadge status={bug.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <CreateBugForm projectId={project.id} />
      </div>
    </div>
  );
}
