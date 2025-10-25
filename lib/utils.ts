export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatRating(rating?: number) {
  if (typeof rating !== "number") return "N/A";
  return `${rating.toFixed(1)} ⭐`;
}

export function formatAppliedCount(count?: number) {
  if (typeof count !== "number") return "0 candidates";
  if (count === 1) return "1 candidate";
  return `${count} candidates`;
}

const DEFAULT_EXPIRY_DAYS = 12;
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function formatDate(value?: string | Date) {
  if (!value) {
    return null;
  }
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

export function getApplyByDate(expiresOn?: string) {
  if (expiresOn) {
    const parsed = new Date(expiresOn);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date(Date.now() + DEFAULT_EXPIRY_DAYS * DAY_IN_MS);
}
