import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardNav } from "@/components/dashboard-nav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: { workspace: true },
    orderBy: { createdAt: "asc" },
  });

  if (!membership) {
    redirect("/register");
  }

  return (
    <div className="min-h-screen md:flex">
      <DashboardNav
        userName={session.user.name ?? session.user.email ?? "Utilisateur"}
        workspaceName={membership.workspace.name}
      />
      <div className="flex-1 px-5 py-8 md:px-10">{children}</div>
    </div>
  );
}
