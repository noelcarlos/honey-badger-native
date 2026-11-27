import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '../utils';

/** Text with the theme colour. Follows the system font size (never disables font scaling). */
function Text({ className, ...props }: TextProps & { className?: string }) {
  return <RNText className={cn('text-base text-foreground', className)} {...props} />;
}

export { Text };
