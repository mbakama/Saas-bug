"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/actions/auth";
import { prisma } from "@/lib/prisma";
import type { ActionState } from "@/lib/actions/auth";

async function getUserWorkspace(userId: string) {
  const membership = await prisma.workspaceMember.findFirst({
    where: { userId },
    include: { workspace: true },
    orderBy: { createdAt: "asc" },
  });
  if (!membership) {
    throw new Error("Aucun espace de travail trouvé");
  }
  return membership;
}

export async function createProjectAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const schema = z.object({
    name: z.string().min(2, "Nom trop court"),
    key: z
      .string()
      .min(2)
      .max(6)
      .regex(/^[A-Z0-9]+$/, "Clé en majuscules (ex: APP)"),
    description: z.string().optional(),
  });

  const parsed = schema.safeParse({
    name: formData.get("name"),
    key: String(formData.get("key") ?? "").toUpperCase(),
    description: formData.get("description") ?? "",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides" };
  }

  const membership = await getUserWorkspace(user.id!);

  const existing = await prisma.project.findUnique({
    where: {
      workspaceId_key: {
        workspaceId: membership.workspaceId,
        key: parsed.data.key,
      },
    },
  });
  if (existing) {
    return { error: "Cette clé de projet existe déjà" };
  }

  const project = await prisma.project.create({
    data: {
      name: parsed.data.name,
      key: parsed.data.key,
      description: parsed.data.description ?? "",
      workspaceId: membership.workspaceId,
    },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/projects/${project.id}`);
}

export async function createBugAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const schema = z.object({
    projectId: z.string().min(1),
    title: z.string().min(3, "Titre trop court"),
    description: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  });

  const parsed = schema.safeParse({
    projectId: formData.get("projectId"),
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    priority: formData.get("priority") ?? "MEDIUM",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides" };
  }

  const membership = await getUserWorkspace(user.id!);
  const project = await prisma.project.findFirst({
    where: {
      id: parsed.data.projectId,
      workspaceId: membership.workspaceId,
    },
  });
  if (!project) {
    return { error: "Projet introuvable" };
  }

  const last = await prisma.bug.findFirst({
    where: { projectId: project.id },
    orderBy: { number: "desc" },
  });

  const bug = await prisma.bug.create({
    data: {
      number: (last?.number ?? 0) + 1,
      title: parsed.data.title,
      description: parsed.data.description ?? "",
      priority: parsed.data.priority,
      projectId: project.id,
      reporterId: user.id!,
    },
  });

  revalidatePath(`/dashboard/projects/${project.id}`);
  revalidatePath("/dashboard");
  redirect(`/dashboard/bugs/${bug.id}`);
}

export async function updateBugStatusAction(formData: FormData) {
  const user = await requireUser();
  const bugId = String(formData.get("bugId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].includes(status)) {
    return;
  }

  const membership = await getUserWorkspace(user.id!);
  const bug = await prisma.bug.findFirst({
    where: {
      id: bugId,
      project: { workspaceId: membership.workspaceId },
    },
  });
  if (!bug) return;

  await prisma.bug.update({
    where: { id: bug.id },
    data: { status },
  });

  revalidatePath(`/dashboard/bugs/${bug.id}`);
  revalidatePath(`/dashboard/projects/${bug.projectId}`);
  revalidatePath("/dashboard");
}
