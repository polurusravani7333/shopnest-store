// Turns 12.5 into "$12.50"
export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

// Turns "men's clothing" into "Men's clothing"
export function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
