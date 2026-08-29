const WEDDING_CLOSE_AT = new Date("2026-12-16T00:00:00+09:00");
const WEDDING_DATE = new Date(2026, 11, 12);

export function isAfterWedding(): boolean {
  return new Date() >= WEDDING_CLOSE_AT;
}

export function getDaysUntilWedding(): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = WEDDING_DATE.getTime() - today.getTime();

  return Math.round(diff / (1000 * 60 * 60 * 24));
}
