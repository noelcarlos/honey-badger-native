import { Text, View } from 'react-native';

import { Input, type InputProps } from '../primitives/input';
import { cn } from '../utils';

type InputFieldProps = InputProps & {
  label: string;
  description?: string;
  /** If present, the field is invalid and the message is announced. */
  error?: string | null;
  containerClassName?: string;
};

/** Label + field + help or error, like honey-badger-react's InputField (without react-hook-form: controlled). */
function InputField({ label, description, error, containerClassName, ...props }: InputFieldProps) {
  return (
    <View className={cn('gap-2', containerClassName)}>
      <Text className="text-base font-medium text-foreground">{label}</Text>
      <Input accessibilityLabel={label} accessibilityHint={description} invalid={!!error} {...props} />
      {error ? (
        <Text accessibilityLiveRegion="polite" role="alert" className="text-sm text-destructive">
          {error}
        </Text>
      ) : description ? (
        <Text className="text-sm text-muted-foreground">{description}</Text>
      ) : null}
    </View>
  );
}

export { InputField };
export type { InputFieldProps };
