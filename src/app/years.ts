export const FIRST_YEAR = 2025;

// Available years, newest first
export const availableYears = (latestYear: number = new Date().getFullYear()): number[] =>
  Array.from({ length: Math.max(latestYear - FIRST_YEAR + 1, 0) }, (_, i) => latestYear - i);
