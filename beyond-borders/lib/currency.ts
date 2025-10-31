// Currency conversion utility
const USD_TO_INR = 83 // Approximate conversion rate

export function convertToINR(priceInUSD: number): number {
  return Math.round(priceInUSD * USD_TO_INR)
}

export function formatINR(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`
}
