export function formatNpr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

export function bikeDisplayName(brand: string, model: string): string {
  return `${brand} ${model}`;
}
