import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const INR_RATE = 83.0; // Fixed conversion rate from USD to INR

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUSDToINR(valueUSD: number, decimals = 2) {
  const inr = valueUSD * INR_RATE;
  return `₹${inr.toFixed(decimals)}`;
}
