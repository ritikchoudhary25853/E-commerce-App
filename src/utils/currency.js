export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value || 0);
}

export function calculateDiscountedPrice(price, discountPercentage = 0) {
  return Number((price - price * (discountPercentage / 100)).toFixed(2));
}
