import { intervalToDuration, parseISO } from "date-fns";

export default (startDate: string, endDate?: string) => {
  // date-fns leaves out units that are zero, so default them
  const { years = 0, months = 0 } = intervalToDuration({
    start: parseISO(startDate),
    end: endDate ? parseISO(endDate) : new Date(),
  });

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);

  return parts.join(" ") || "less than 1 mo";
};
