/**
 * Formats an amount as Indian rupees with Indian digit grouping
 * (12,34,567) without relying on Intl support in the JS engine.
 */
export function formatRupees(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  const digits = String(Math.abs(rounded));

  if (digits.length <= 3) return `${sign}₹${digits}`;

  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/(\d)(?=(\d\d)+$)/g, '$1,');
  return `${sign}₹${rest},${lastThree}`;
}

export function savingsPercent(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function savingsAmount(price: number, mrp: number): number {
  return Math.max(0, mrp - price);
}
