import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    NOTES: "from-blue-500 to-cyan-500",
    PRINT: "from-green-500 to-emerald-500",
    FOOD: "from-orange-500 to-red-500",
    RIDE: "from-purple-500 to-violet-500",
    ERRANDS: "from-yellow-500 to-amber-500",
    TUTORING: "from-indigo-500 to-blue-500",
    LAUNDRY: "from-pink-500 to-rose-500",
    OTHER: "from-gray-500 to-slate-500",
  };
  return colors[category] ?? "from-purple-500 to-blue-500";
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    NOTES: "📚",
    PRINT: "🖨️",
    FOOD: "🍕",
    RIDE: "🛵",
    ERRANDS: "🏃",
    TUTORING: "🎓",
    LAUNDRY: "👕",
    OTHER: "✨",
  };
  return icons[category] ?? "✨";
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    OPEN: "text-green-400 bg-green-400/10",
    BIDDING: "text-blue-400 bg-blue-400/10",
    ACCEPTED: "text-purple-400 bg-purple-400/10",
    IN_PROGRESS: "text-yellow-400 bg-yellow-400/10",
    COMPLETED: "text-emerald-400 bg-emerald-400/10",
    CANCELLED: "text-red-400 bg-red-400/10",
    PENDING: "text-orange-400 bg-orange-400/10",
    DELIVERED: "text-teal-400 bg-teal-400/10",
  };
  return colors[status] ?? "text-gray-400 bg-gray-400/10";
}
