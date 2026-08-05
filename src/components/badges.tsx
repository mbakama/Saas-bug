import { priorityLabel, statusLabel } from "@/lib/constants";

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    OPEN: "badge-open",
    IN_PROGRESS: "badge-progress",
    RESOLVED: "badge-resolved",
    CLOSED: "badge-closed",
  };
  return <span className={`badge ${map[status] ?? "badge-closed"}`}>{statusLabel(status)}</span>;
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    LOW: "badge-low",
    MEDIUM: "badge-medium",
    HIGH: "badge-high",
    CRITICAL: "badge-critical",
  };
  return (
    <span className={`badge ${map[priority] ?? "badge-medium"}`}>
      {priorityLabel(priority)}
    </span>
  );
}
