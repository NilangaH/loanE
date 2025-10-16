import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD', // This can be configured in settings later
  }).format(amount);
}

export function generateSmsLink(phone: string, body: string) {
  const params = new URLSearchParams({ body });
  return `sms:${phone}?${params.toString()}`;
}
