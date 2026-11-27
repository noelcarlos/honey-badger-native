import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { cn } from '../utils';

interface ListItemProps {
  title: string;
  description?: string;
  /** Left: an icon or an image. Right: a value, a badge, a chevron... */
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
  className?: string;
}

/** A list row at least 56 dp tall. With `onPress` it is a button. */
function ListItem({ title, description, leading, trailing, onPress, className }: ListItemProps) {
  const content = (
    <>
      {leading}
      <View className="flex-1 gap-0.5">
        <Text className="text-base font-medium text-foreground">{title}</Text>
        {description ? <Text className="text-sm text-muted-foreground">{description}</Text> : null}
      </View>
      {trailing}
    </>
  );
  const classes = cn('min-h-14 flex-row items-center gap-3 px-4 py-3', className);
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress} className={cn(classes, 'active:bg-muted')}>
      {content}
    </Pressable>
  ) : (
    <View className={classes}>{content}</View>
  );
}

export { ListItem };
export type { ListItemProps };
