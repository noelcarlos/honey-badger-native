import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Pressable, type PressableProps, Text } from 'react-native';

import { cn } from '../utils';

/**
 * Same variants and sizes as honey-badger-react. On touch the default size is bigger: 56 dp, to use with one hand
 * (and sweaty hands). `ghost` has its text in `primary`, so that it reads as an action and not as plain text (0.2.0).
 */
const buttonVariants = cva('flex-row items-center justify-center gap-2 rounded-2xl border border-transparent', {
  variants: {
    variant: {
      default: 'bg-primary active:opacity-80',
      outline: 'border-input bg-card active:bg-muted',
      ghost: 'bg-transparent active:bg-muted',
      secondary: 'bg-secondary active:opacity-80',
      destructive: 'bg-destructive active:opacity-80',
      link: 'bg-transparent',
    },
    size: {
      default: 'min-h-14 px-6 py-2',
      sm: 'min-h-11 px-4 py-1.5',
      lg: 'min-h-16 px-8 py-3',
      xs: 'min-h-9 px-3 py-1',
      icon: 'size-14 p-0',
      'icon-sm': 'size-11 p-0',
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

const buttonTextVariants = cva('text-center font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      outline: 'text-foreground',
      ghost: 'text-primary',
      secondary: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      link: 'text-primary underline',
    },
    size: {
      default: 'text-lg',
      sm: 'text-base',
      lg: 'text-xl',
      xs: 'text-sm',
      icon: 'text-lg',
      'icon-sm': 'text-base',
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

type ButtonProps = Omit<PressableProps, 'children'> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    textClassName?: string;
    /** A string is drawn with the variant's text style; anything else (an icon...) goes as is. */
    children?: ReactNode;
  };

function Button({ className, textClassName, variant, size, disabled, children, ...props }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      className={cn(buttonVariants({ variant, size }), disabled && 'opacity-40', className)}
      {...props}
    >
      {typeof children === 'string' || typeof children === 'number' ? (
        <Text className={cn(buttonTextVariants({ variant, size }), textClassName)}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
