export function formatOrderTotal(totalAmount?: number): string {
  if (!totalAmount) return "$0.00";
  const amount = totalAmount >= 1000 ? totalAmount / 100 : totalAmount;
  return `$${amount.toFixed(2)}`;
}
