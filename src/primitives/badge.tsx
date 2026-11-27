import { cva, type VariantProps } from 'class-variance-authority';
import { Text, View, type ViewProps } from 'react-native';

import { cn } from '../utils';

/** Same variants as honey-badger-react, plus `reward` (streaks, achievements, records: the only use of amber). */
const badgeVariants = cva('self-start flex-row items-center rounded-full border border-transparent px-3 py-1', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      destructive: 'bg-destructive',
      outline: 'border-border',
      reward: 'bg-reward',
    },
  },
  defaultVariants: { variant: 'default' },
});

const badgeTextVariants = cva('text-sm font-medium', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
      reward: 'text-reward-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

type BadgeProps = ViewProps & VariantProps<typeof badgeVariants> & { className?: string; children: string };

function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <View className={cn(badgeVariants({ variant }), className)} {...props}>
      <Text className={badgeTextVariants({ variant })}>{children}</Text>
    </View>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };
