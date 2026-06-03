export function formatOrderTotal(totalAmount?: number): string {
  if (!totalAmount) return "$0.00";
  const amount = totalAmount >= 1000 ? totalAmount / 100 : totalAmount;
  return `$${amount.toFixed(2)}`;
}

export function formatDeliveryAddress(details: {
  address?: string;
  city?: string;
  country?: string;
}): string {
  const parts = [details.address, details.city, details.country].filter(
    (part) => part && part.trim().length > 0
  );
  return parts.join(", ");
}
