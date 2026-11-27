import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, Text, View } from 'react-native';

import { cn } from '../utils';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** What the dark area behind says to a screen reader (it closes the dialog): comes from the app, translated. */
  closeLabel: string;
  /** `sheet` comes up from the bottom (the usual one on a phone); `center` is a centred dialog. */
  placement?: 'sheet' | 'center';
  className?: string;
  children?: ReactNode;
}

/** Same name as honey-badger-react's Dialog. On a phone it is usually a bottom sheet. Back button and backdrop close it. */
function Dialog({ open, onOpenChange, title, description, closeLabel, placement = 'sheet', className, children }: DialogProps) {
  return (
    <Modal transparent visible={open} animationType={placement === 'sheet' ? 'slide' : 'fade'} onRequestClose={() => onOpenChange(false)}>
      {/* With a field inside, the keyboard must push the sheet up instead of covering it. In a Modal on Android only
          `padding` does it (`height` leaves the sheet under the keyboard): checked on an emulator. */}
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <View className={cn('flex-1 bg-black/50', placement === 'sheet' ? 'justify-end' : 'justify-center p-6')}>
          <Pressable accessibilityRole="button" accessibilityLabel={closeLabel} className="absolute inset-0" onPress={() => onOpenChange(false)} />
          <View
            accessibilityViewIsModal
            role="dialog"
            aria-label={title}
            className={cn('gap-4 bg-popover p-6', placement === 'sheet' ? 'rounded-t-3xl pb-10' : 'rounded-3xl', className)}
          >
            <View className="gap-1">
              <Text accessibilityRole="header" className="text-xl font-semibold text-popover-foreground">
                {title}
              </Text>
              {description ? <Text className="text-base text-muted-foreground">{description}</Text> : null}
            </View>
            {children}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export { Dialog };
export type { DialogProps };
