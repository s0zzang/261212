const WEDDING_CLOSE_AT = new Date("2026-12-16T00:00:00+09:00");

export function isAfterWedding(): boolean {
  return new Date() >= WEDDING_CLOSE_AT;
}
