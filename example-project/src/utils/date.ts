import { format, formatDistance, formatRelative, isValid, parseISO } from "date-fns";
import { DATE_FORMATS } from "./constants";

/**
 * Format date using predefined formats
 */
export function formatDate(date: Date | string, formatType: keyof typeof DATE_FORMATS = "MEDIUM"): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    return "Invalid Date";
  }

  return format(dateObj, DATE_FORMATS[formatType]);
}

/**
 * Format date relative to now (e.g., "2 hours ago")
 */
export function formatRelativeDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    return "Invalid Date";
  }

  return formatDistance(dateObj, new Date(), { addSuffix: true });
}

/**
 * Format date relative with context (e.g., "yesterday at 3:00 PM")
 */
export function formatRelativeDateWithContext(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    return "Invalid Date";
  }

  return formatRelative(dateObj, new Date());
}
