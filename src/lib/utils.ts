// Utility functions used throughout the app
// AI generated

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// Used in eventCard.tsx
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Currency symbol mapping
const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CAD: 'C$',
  AUD: 'A$',
};

// Get currency symbol
export function getCurrencySymbol(currency: string): string {
  return currencySymbols[currency] || currency;
}

// Format price with currency
export function formatPrice(amount: number, currency: string): string {
  const symbol = getCurrencySymbol(currency);
  
  // For currencies like JPY that don't use decimals
  if (currency === 'JPY') {
    return `${symbol}${Math.round(amount)}`;
  }
  
  return `${symbol}${amount.toFixed(2)}`;
}

// Format price range
export function formatPriceRange(priceMin: number, priceMax: number | undefined, currency: string): string {
  if (!priceMax || priceMin === priceMax) {
    // Single price
    return formatPrice(priceMin, currency);
  }
  
  // Price range
  const symbol = getCurrencySymbol(currency);
  if (currency === 'JPY') {
    return `${symbol}${Math.round(priceMin)} - ${symbol}${Math.round(priceMax)}`;
  }
  
  return `${symbol}${priceMin.toFixed(2)} - ${symbol}${priceMax.toFixed(2)}`;
}

// Format large numbers with abbreviations (1000 -> 1k, 1500 -> 1.5k, etc.)
export function formatNumber(num: number): string {
  if (num < 1000) {
    return num.toString();
  }
  
  if (num < 1000000) {
    // Thousands (k)
    const thousands = num / 1000;
    return thousands % 1 === 0 
      ? `${thousands}k` 
      : `${thousands.toFixed(1)}k`;
  }
  
  if (num < 1000000000) {
    // Millions (M)
    const millions = num / 1000000;
    return millions % 1 === 0 
      ? `${millions}M` 
      : `${millions.toFixed(1)}M`;
  }
  
  // Billions (B)
  const billions = num / 1000000000;
  return billions % 1 === 0 
    ? `${billions}B` 
    : `${billions.toFixed(1)}B`;
}

// Format event date
export function formatEventDate(dateString: string): string {
  // Parse the ISO string to a Date object
  const date = new Date(dateString);

  // Use Intl.DateTimeFormat for locale-aware formatting
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short', // Sat
    month: 'short',   // May
    day: 'numeric',   // 10
  }).format(date);
}

// ------------------------------
// ------------------------------

// ------------------------------
// ------------------------------

// URL parsing functions for profile links
export function parseDomainFromUrl(url: string): string {
  try {
    // Add protocol if missing
    const urlWithProtocol = url.startsWith('http') ? url : `https://${url}`
    const urlObj = new URL(urlWithProtocol)
    let domain = urlObj.hostname.toLowerCase()
    
    // Remove 'www.' prefix if present
    domain = domain.replace(/^www\./, '')
    
    // Get the main domain name (before the first dot)
    const domainParts = domain.split('.')
    const mainDomain = domainParts[0]
    
    // Get the path and extract meaningful part
    let path = urlObj.pathname
    
    // Remove leading and trailing slashes
    path = path.replace(/^\/+|\/+$/g, '')
    
    // For common patterns, extract the username/identifier
    if (path) {
      // Remove common prefixes like 'in/', 'user/', 'channel/', etc.
      path = path.replace(/^(in|user|channel|c|@)\//, '')
      
      // Take only the first part of the path (before next slash)
      const pathParts = path.split('/')
      const identifier = pathParts[0]
      
      if (identifier && identifier.length > 0) {
        return `${mainDomain}/${identifier}`
      }
    }
    
    // If no meaningful path, just return the domain
    return mainDomain
  } catch (error) {
    // If URL parsing fails, try to extract domain manually
    const match = url.match(/(?:https?:\/\/)?(?:www\.)?([^\/\?]+)/i)
    if (match && match[1]) {
      const domain = match[1].split('.')[0]
      return domain.toLowerCase()
    }
    return 'website'
  }
}