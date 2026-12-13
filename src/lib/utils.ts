import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

;window.__airoRenderReceipts?.evaluated("/src/lib/utils.ts","51bbf14cd1f84f49aab2e0dbee420137015d56b6677bb439e83a908cd292cce1");