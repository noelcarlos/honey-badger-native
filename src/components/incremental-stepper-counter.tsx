import { Text, View } from 'react-native';

import { Button } from '../primitives/button';
import { cn } from '../utils';

/**
 * The value after one step, kept within `min`..`max` and on the `step` grid, without float noise (`0.1 + 0.2` → `0.3`,
 * `82.5 + 2.5` → `85`). Screen reader actions go through here too, so they can't leave the limits either.
 */
export function stepValue(value: number, delta: number, { min = -Infinity, max = Infinity, step = 1 } = {}): number {
  const decimals = (String(step).split('.')[1] ?? '').length;
  const onGrid = Number((Math.round((value + delta) / step) * step).toFixed(decimals));
  return Math.min(max, Math.max(min, onGrid));
}

interface IncrementalStepperCounterProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  /** How the value is shown and read (`82.5 kg`). By default, the number. */
  format?: (value: number) => string;
  /** Screen reader labels of the − and + buttons: come from the app, translated. */
  decrementLabel: string;
  incrementLabel: string;
  className?: string;
}

/** The +/− stepper (honey-badger-react's IncrementalStepperCounter): big buttons, and "adjustable" for screen readers. */
function IncrementalStepperCounter({
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  label,
  format = String,
  decrementLabel,
  incrementLabel,
  className,
}: IncrementalStepperCounterProps) {
  const change = (delta: number) => {
    const next = stepValue(value, delta, { min, max, step });
    if (next !== value) {
      onChange(next);
    }
  };
  const text = format(value);

  return (
    <View className={cn('gap-2', className)}>
      {label ? <Text className="text-base font-medium text-foreground">{label}</Text> : null}
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        aria-valuenow={value}
        aria-valuetext={text}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => change(e.nativeEvent.actionName === 'increment' ? step : -step)}
        className="flex-row items-center gap-3"
      >
        <Button variant="secondary" size="icon" accessibilityLabel={decrementLabel} disabled={value <= min} onPress={() => change(-step)}>
          −
        </Button>
        <Text className="min-w-24 flex-1 text-center text-3xl font-semibold tabular-nums text-foreground">{text}</Text>
        <Button variant="secondary" size="icon" accessibilityLabel={incrementLabel} disabled={value >= max} onPress={() => change(step)}>
          +
        </Button>
      </View>
    </View>
  );
}

export { IncrementalStepperCounter };
export type { IncrementalStepperCounterProps };
