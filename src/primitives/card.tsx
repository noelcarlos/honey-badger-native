import { Text, type TextProps, View, type ViewProps } from 'react-native';

import { cn } from '../utils';

type V = ViewProps & { className?: string };
type T = TextProps & { className?: string };

/** Same parts as honey-badger-react: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter. */
function Card({ className, ...props }: V) {
  return <View className={cn('rounded-2xl border border-border bg-card', className)} {...props} />;
}

function CardHeader({ className, ...props }: V) {
  return <View className={cn('gap-1 px-5 pt-5', className)} {...props} />;
}

function CardTitle({ className, ...props }: T) {
  return <Text accessibilityRole="header" className={cn('text-lg font-semibold text-card-foreground', className)} {...props} />;
}

function CardDescription({ className, ...props }: T) {
  return <Text className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

function CardContent({ className, ...props }: V) {
  return <View className={cn('px-5 py-4', className)} {...props} />;
}

function CardFooter({ className, ...props }: V) {
  return <View className={cn('flex-row items-center gap-3 border-t border-border px-5 py-4', className)} {...props} />;
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
