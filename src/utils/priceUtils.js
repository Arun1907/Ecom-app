export function toPaise(raw) {
  if (raw == null) return 0;
  const n = Number(raw);
  if (Number.isNaN(n)) return 0;

  if (Number.isInteger(n) && Math.abs(n) >= 1000) {
    return n;
  }

  return Math.round(n * 100);
}

export function formatPrice(paise) {
  const n = Number(paise) || 0;
  return "₹" + (n / 100).toFixed(2);
}
