import type { ReactNode } from 'react';
import { Modal, StyleSheet, View, type ViewStyle } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';

const styles = StyleSheet.create({
  root: { flex: 1 },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
});

export function HomeModal({
  title,
  children,
  onClose,
  onShow,
  onDismiss,
}: {
  title?: string;
  children: ReactNode;
  onClose: () => void;
  onShow: () => void;
  onDismiss?: () => void;
}) {
  return (
    <Modal
      visible={title !== undefined}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      accessibilityLabel={title}
      onRequestClose={onClose}
      onShow={onShow}
      onDismiss={onDismiss}
    >
      {title !== undefined && (
        <SafeAreaProvider>
          <GestureHandlerRootView style={styles.root}>
            {children}
          </GestureHandlerRootView>
        </SafeAreaProvider>
      )}
    </Modal>
  );
}

export function OverlayBackdrop({
  animatedStyle,
  onPress,
}: {
  animatedStyle: AnimatedStyle<ViewStyle>;
  onPress: () => void;
}) {
  return (
    <Animated.View style={[styles.backdrop, animatedStyle]}>
      <View
        aria-hidden
        className="flex-1"
        onStartShouldSetResponder={() => true}
        onResponderRelease={onPress}
      />
    </Animated.View>
  );
}
