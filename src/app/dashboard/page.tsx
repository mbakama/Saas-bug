import Link from "next/link";
import { requireUser } from "@/lib/actions/auth";
import { prisma } from "@/lib/prisma";
import { PriorityBadge, StatusBadge } from "@/components/badges";

export const metadata = { title: "Tableau de bord" };

export default async function DashboardPage() {
  const user = await requireUser();

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: user.id! },
    orderBy: { createdAt: "asc" },
  });

  if (!membership) {
    return null;
  }

  const projects = await prisma.project.findMany({
    where: { workspaceId: membership.workspaceId },
    include: {
      bugs: {
        orderBy: { updatedAt: "desc" },
        take: 5,
      },
      _count: { select: { bugs: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  const openBugs = await prisma.bug.count({
    where: {
      project: { workspaceId: membership.workspaceId },
      status: { in: ["OPEN", "IN_PROGRESS"] },
    },
  });

  const recentBugs = await prisma.bug.findMany({
    where: { project: { workspaceId: membership.workspaceId } },
    include: { project: true },
    orderBy: { updatedAt: "desc" },
    take: 8,
  });

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[var(--brand-deep)] sm:text-4xl">
            Vue d’ensemble
          </h1>
          <p className="mt-2 text-[var(--muted)]">
            {openBugs} bug{openBugs > 1 ? "s" : ""} actif
            {openBugs > 1 ? "s" : ""} · {projects.length} projet
            {projects.length > 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/dashboard/projects/new" className="btn-primary">
          Nouveau projet
        </Link>
      </div>

      <section>
        <h2 className="font-display text-xl font-semibold">Projets</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="rounded-[1.25rem] border border-[var(--line)] bg-white/80 p-5 transition hover:border-[var(--brand)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-lg font-semibold">{project.name}</p>
                <span className="badge badge-medium">{project.key}</span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-[var(--muted)]">
                {project.description || "Aucune description"}
              </p>
              <p className="mt-4 text-sm font-medium text-[var(--ink-soft)]">
                {project._count.bugs} bug{project._count.bugs > 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Activité récente</h2>
        <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--line)] bg-white/80">
          {recentBugs.length === 0 ? (
            <p className="p-6 text-[var(--muted)]">
              Aucun bug pour l’instant. Ouvrez un projet pour en créer un.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {recentBugs.map((bug) => (
                <li key={bug.id}>
                  <Link
                    href={`/dashboard/bugs/${bug.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--hero-mist)]/40"
                  >
                    <div>
                      <p className="font-semibold text-[var(--ink)]">
                        {bug.project.key}-{bug.number} · {bug.title}
                      </p>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {bug.project.name}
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
        </div>
      </section>
    </div>
  );
}
