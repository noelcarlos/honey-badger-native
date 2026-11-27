import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Same as honey-badger-react: later classes win (`cn('h-10', 'h-14')` → `h-14`). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * The colour tokens components use, with the same names as honey-badger-react (`bg-primary`, `text-muted-foreground`,
 * `border-input`...). The app gives their values (for Praxioflow, `pf-theme`) as Tailwind colours that read CSS
 * variables, so light and dark switch without touching the components.
 */
export const TOKENS = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'reward',
  'reward-foreground',
  'border',
  'input',
  'ring',
] as const;

export type HoneyBadgerToken = (typeof TOKENS)[number];
