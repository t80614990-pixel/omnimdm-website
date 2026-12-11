import { CircleDot } from "lucide-react";

export function StatusBadge() {
  return (
    <span className="status-badge">
      <CircleDot size={12} />
      In Development
    </span>
  );
}
