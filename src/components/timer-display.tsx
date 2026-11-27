import { Text } from 'react-native';

import { cn } from '../utils';

/** `90` → `1:30`, `5` → `0:05`, `3725` → `1:02:05`. Negative counts as 0. */
export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

interface TimerDisplayProps {
  seconds: number;
  /** How a screen reader says it ("1 minute 30 seconds"): comes from the app, translated. */
  accessibilityLabel: string;
  className?: string;
}

/** The big number of the rest timer: fixed-width digits so it doesn't jump when it changes. */
function TimerDisplay({ seconds, accessibilityLabel, className }: TimerDisplayProps) {
  return (
    <Text
      accessibilityRole="timer"
      accessibilityLabel={accessibilityLabel}
      className={cn('text-center text-7xl font-bold tabular-nums text-foreground', className)}
    >
      {formatTime(seconds)}
    </Text>
  );
}

export { TimerDisplay };
export type { TimerDisplayProps };
