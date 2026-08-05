export const BUG_STATUSES = [
  { value: "OPEN", label: "Ouvert" },
  { value: "IN_PROGRESS", label: "En cours" },
  { value: "RESOLVED", label: "Résolu" },
  { value: "CLOSED", label: "Fermé" },
] as const;

export const BUG_PRIORITIES = [
  { value: "LOW", label: "Basse" },
  { value: "MEDIUM", label: "Moyenne" },
  { value: "HIGH", label: "Haute" },
  { value: "CRITICAL", label: "Critique" },
] as const;

export type BugStatus = (typeof BUG_STATUSES)[number]["value"];
export type BugPriority = (typeof BUG_PRIORITIES)[number]["value"];

export function statusLabel(status: string) {
  return BUG_STATUSES.find((s) => s.value === status)?.label ?? status;
}

export function priorityLabel(priority: string) {
  return BUG_PRIORITIES.find((p) => p.value === priority)?.label ?? priority;
}
