import { TextInput, type TextInputProps } from 'react-native';

import { cn } from '../utils';

type InputProps = TextInputProps & { className?: string; invalid?: boolean };

/** A text field as tall as a button, with a border that can be seen (WCAG 1.4.11) and the theme's placeholder. */
function Input({ className, invalid, editable = true, ...props }: InputProps) {
  return (
    <TextInput
      editable={editable}
      aria-invalid={invalid}
      className={cn(
        'h-14 rounded-2xl border border-input bg-card px-4 text-lg text-foreground placeholder:text-muted-foreground',
        'focus:border-ring',
        invalid && 'border-destructive',
        !editable && 'opacity-40',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
export type { InputProps };
