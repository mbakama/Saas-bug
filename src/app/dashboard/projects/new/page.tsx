import { CreateProjectForm } from "@/components/dashboard-forms";

export const metadata = { title: "Nouveau projet" };

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="font-display mb-2 text-3xl font-semibold text-[var(--brand-deep)]">
        Nouveau projet
      </h1>
      <p className="mb-8 text-[var(--muted)]">
        Chaque projet a une clé courte pour numéroter vos bugs (ex: APP-12).
      </p>
      <CreateProjectForm />
    </div>
  );
}
