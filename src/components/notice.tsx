import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { cn } from '../utils';

const noticeVariants = cva('gap-1 rounded-2xl p-4', {
  variants: {
    variant: {
      default: 'bg-secondary',
      destructive: 'bg-destructive',
      reward: 'bg-reward',
    },
  },
  defaultVariants: { variant: 'default' },
});

const noticeTextVariants = cva('', {
  variants: {
    variant: {
      default: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      reward: 'text-reward-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

type NoticeProps = VariantProps<typeof noticeVariants> & {
  title?: string;
  children?: ReactNode;
  className?: string;
};

/** A message inside the screen (not a toast). `destructive` is announced as soon as it appears. */
function Notice({ variant, title, children, className }: NoticeProps) {
  const urgent = variant === 'destructive';
  return (
    <View
      role={urgent ? 'alert' : undefined}
      accessibilityLiveRegion={urgent ? 'assertive' : 'polite'}
      className={cn(noticeVariants({ variant }), className)}
    >
      {title ? <Text className={cn('text-base font-semibold', noticeTextVariants({ variant }))}>{title}</Text> : null}
      {typeof children === 'string' ? <Text className={cn('text-base', noticeTextVariants({ variant }))}>{children}</Text> : children}
    </View>
  );
}

export { Notice, noticeVariants };
export type { NoticeProps };
