import { Pressable, Text, View } from 'react-native';

import { cn } from '../utils';

interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string = string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** What the group is, for screen readers. */
  label: string;
  className?: string;
}

/**
 * Same name as honey-badger-react's; here controlled (value / onValueChange). A radio group for screen readers. The
 * selected option is filled with `primary`: white on light gray could not be told apart (0.2.0).
 */
function SegmentedControl<T extends string>({ options, value, onValueChange, label, className }: SegmentedControlProps<T>) {
  return (
    <View role="radiogroup" aria-label={label} className={cn('flex-row gap-1 rounded-2xl bg-muted p-1', className)}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            role="radio"
            aria-checked={selected}
            accessibilityState={{ checked: selected }}
            onPress={() => !selected && onValueChange(o.value)}
            className={cn('h-12 flex-1 items-center justify-center rounded-xl', selected && 'bg-primary')}
          >
            <Text className={cn('text-base', selected ? 'font-semibold text-primary-foreground' : 'font-medium text-muted-foreground')}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export { SegmentedControl };
export type { SegmentedControlProps, SegmentedOption };
