export type ClassValue = string | false | null | undefined;

/** Join conditional class names without adding another runtime dependency. */
export function cn(...values: ClassValue[]) {
  return values.filter(Boolean).join(' ');
}
