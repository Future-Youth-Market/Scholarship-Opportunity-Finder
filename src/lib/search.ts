import type { Scholarship } from "../data/schema";
export type SortOrder = "deadline" | "name" | "award-high" | "award-low";
export function searchScholarships<T extends Scholarship>(
  data: readonly T[],
  query: string,
): T[] {
  const term = query.trim().toLocaleLowerCase();
  return data.filter((s) =>
    [s.name, s.provider, s.eligibility, s.restrictions]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase()
      .includes(term),
  );
}
// Compare only explicit dollar amounts, using the upper endpoint of a range.
export function awardAmount(award?: string): number | undefined {
  const text = award?.trim();
  if (!text) return undefined;
  const amount = "(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d{1,2})?";
  const pattern = new RegExp(
    "^(?:(?:up to|multiple scholarships of)\\s+)?\\$(" +
      amount +
      ")(?:\\s*[-–—]\\s*\\$?(" +
      amount +
      "))?(?=\\s|\\(|$)",
    "i",
  );
  const match = text.match(pattern);
  if (
    !match ||
    /^\s*(?:thousand|million|billion|[km]\b)/i.test(text.slice(match[0].length))
  )
    return undefined;
  const lower = Number(match[1].replaceAll(",", ""));
  const upper = Number((match[2] ?? match[1]).replaceAll(",", ""));
  if (
    !Number.isFinite(upper) ||
    upper > Number.MAX_SAFE_INTEGER ||
    upper < lower
  )
    return undefined;
  return upper;
}

export function matchesCriteria(
  scholarship: Scholarship,
  location: string,
  age: number | undefined,
  minimumAward: number,
): boolean {
  const normalize = (value: string) =>
    value
      .normalize("NFKC")
      .toLowerCase()
      .replaceAll(".", "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const text = [scholarship.eligibility, scholarship.restrictions]
    .filter(Boolean)
    .join("\n");
  const place = normalize(location);
  if (place && !(" " + normalize(text) + " ").includes(" " + place + " "))
    return false;
  if (minimumAward > 0 && (awardAmount(scholarship.award) ?? 0) < minimumAward)
    return false;
  if (age === undefined) return true;

  // Conditional consent or alternative pathways do not establish an age limit.
  const eligibility = (scholarship.eligibility ?? "")
    .split("\n")
    .map((line) => line.replace(/^\s*[-~–—•*]\s*/, "").trim())
    .filter(
      (line) =>
        /^(?:ages?\s*:?\s*\d|open internationally to students ages?\b|(?:applicants?|students?|candidates?)\s+(?:must be|aged?|ages?)\b|must be\b|be\b|unmarried\b)/i.test(
          line,
        ) &&
        !/\b(?:if|unless|parent|parental|guardian|consent)\b/i.test(line) &&
        !/\bor\b/i.test(line.replace(/\bor (?:younger|older)\b/gi, "")),
    )
    .join("\n");
  const range =
    eligibility.match(/\bages?\s*:?\s*(\d{1,2})\s*[-–—]\s*(\d{1,2})\b/i) ??
    eligibility.match(/\bbetween\s+(\d{1,2})\s+and\s+(\d{1,2})\s+years?\b/i);
  const under = eligibility.match(
    /\bunder\s+(?:the age\s+(?:of\s+)?)?(\d{1,2})\b/i,
  );
  const younger = eligibility.match(/\b(\d{1,2})\s+or younger\b/i);
  const older = eligibility.match(/\b(\d{1,2})\s+or older\b/i);
  if (range && (age < Number(range[1]) || age > Number(range[2]))) return false;
  if (under && age >= Number(under[1])) return false;
  if (younger && age > Number(younger[1])) return false;
  if (older && age < Number(older[1])) return false;
  return true;
}

export function sortScholarships<T extends Scholarship>(
  data: readonly T[],
  order: SortOrder,
  today = new Date().toISOString().slice(0, 10),
): T[] {
  const name = (a: T, b: T) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base" }) ||
    a.id.localeCompare(b.id);
  const group = (s: T) => (!s.deadline ? 2 : s.deadline < today ? 1 : 0);
  return [...data].sort((a, b) => {
    if (order === "name") return name(a, b);
    if (order === "award-high" || order === "award-low") {
      const left = awardAmount(a.award);
      const right = awardAmount(b.award);
      if (left === undefined) return right === undefined ? name(a, b) : 1;
      if (right === undefined) return -1;
      return (
        (order === "award-high" ? right - left : left - right) || name(a, b)
      );
    }
    const difference = group(a) - group(b);
    if (difference) return difference;
    if (a.deadline && b.deadline && a.deadline !== b.deadline)
      return group(a) === 1
        ? b.deadline.localeCompare(a.deadline)
        : a.deadline.localeCompare(b.deadline);
    return name(a, b);
  });
}
export function formatDate(value?: string): string {
  return value
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(value + "T00:00:00Z"))
    : "Not provided";
}
export function deadlineLabel(s: Scholarship): string {
  return s.deadline
    ? formatDate(s.deadline)
    : s.deadlineText
      ? `${s.deadlineText} (date unconfirmed)`
      : "Deadline not provided";
}
