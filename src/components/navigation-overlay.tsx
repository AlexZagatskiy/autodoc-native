import Feather from '@expo/vector-icons/Feather';
import { useRef } from 'react';
import {
  AccessibilityInfo,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import {
  type Edge,
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import Animated, {
  cancelAnimation,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN, scheduleOnUI } from 'react-native-worklets';

import carbon from '../../tailwind.theme.cjs';

const { colors } = carbon;
const isWeb = Platform.OS === 'web';
const spring = {
  stiffness: 290,
  damping: 22,
  mass: 1,
  reduceMotion: ReduceMotion.System,
};
const dismissSpring = { ...spring, overshootClamping: true };

type OverlayEdge = 'left' | 'top' | 'right';

const styles = StyleSheet.create({
  gestureRoot: { flex: 1 },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  side: {
    height: '100%',
    width: '80%',
    maxWidth: 340,
  },
  top: {
    width: '100%',
  },
});

const edges = {
  left: {
    safeArea: ['top', 'left', 'bottom'] satisfies Edge[],
    surface: 'flex-1 rounded-r-sheet border-y border-r',
    extension: 'absolute inset-y-0 -left-8 w-8 bg-surface',
  },
  top: {
    safeArea: ['top', 'left', 'right'] satisfies Edge[],
    surface: 'rounded-b-sheet border-x border-b',
    extension: 'absolute inset-x-0 -top-8 h-8 bg-surface',
  },
  right: {
    safeArea: ['top', 'right', 'bottom'] satisfies Edge[],
    surface: 'flex-1 rounded-l-sheet border-y border-l',
    extension: 'absolute inset-y-0 -right-8 w-8 bg-surface',
  },
};

export function NavigationOverlay({
  overlay,
  onClose,
  onDismiss,
}: {
  overlay: { edge: OverlayEdge; title: string; message: string } | null;
  onClose: () => void;
  onDismiss?: () => void;
}) {
  const closeButton = useRef<View>(null);
  const progress = useSharedValue(0);
  const panelLength = useSharedValue(1);
  const closing = useSharedValue(false);
  const dragging = useSharedValue(false);
  const dragStart = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  const edge = overlay?.edge;
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: reduceMotion ? 1 : Math.min(1, Math.max(0, progress.get())),
  }));
  const panelStyle = useAnimatedStyle<ViewStyle>(() => {
    const distance = reduceMotion ? 0 : (1 - progress.get()) * 100;
    if (edge === 'top') {
      return { transform: [{ translateY: `${-distance}%` as const }] };
    }

    const horizontal = edge === 'right' ? distance : -distance;
    return { transform: [{ translateX: `${horizontal}%` as const }] };
  });

  function focusCloseButton() {
    const button = closeButton.current;
    if (!button) return;

    if (isWeb) {
      (button as unknown as HTMLElement).focus({ preventScroll: true });
    } else {
      AccessibilityInfo.sendAccessibilityEvent(button, 'focus');
    }
  }

  function showOverlay() {
    closing.set(false);
    progress.set(
      withSpring(1, spring, (finished) => {
        if (finished && !isWeb) scheduleOnRN(focusCloseButton);
      }),
    );
    if (isWeb) requestAnimationFrame(focusCloseButton);
  }

  function dismiss() {
    'worklet';
    if (closing.get()) return;

    closing.set(true);
    progress.set(
      withSpring(0, dismissSpring, (finished) => {
        if (finished) scheduleOnRN(onClose);
      }),
    );
  }

  function closeOverlay() {
    scheduleOnUI(dismiss);
  }

  function outward(x: number, y: number) {
    'worklet';
    if (edge === 'top') return -y;
    return edge === 'right' ? x : -x;
  }

  const swipe = Gesture.Pan()
    .onStart(() => {
      if (closing.get()) return;

      dragStart.set(progress.get());
      dragging.set(true);
      cancelAnimation(progress);
    })
    .onUpdate(({ translationX, translationY }) => {
      if (!dragging.get() || closing.get()) return;

      const displacement = outward(translationX, translationY);
      progress.set(
        Math.min(
          1,
          Math.max(0, dragStart.get() - displacement / panelLength.get()),
        ),
      );
    })
    .onEnd(({ translationX, translationY, velocityX, velocityY }, success) => {
      if (!success || !dragging.get() || closing.get()) return;

      const distance = outward(translationX, translationY);
      const velocity = outward(velocityX, velocityY);
      if (
        distance >= Math.min(96, panelLength.get() * 0.35) ||
        (distance > 16 && velocity > 800)
      ) {
        dismiss();
      } else {
        progress.set(withSpring(1, spring));
      }
    })
    .onFinalize((_event, success) => {
      if (!success && dragging.get() && !closing.get()) {
        progress.set(withSpring(1, spring));
      }
      dragging.set(false);
    });

  if (edge === 'top') {
    swipe.activeOffsetY(-10).failOffsetX([-18, 18]);
  } else {
    swipe.activeOffsetX(edge === 'right' ? 10 : -10).failOffsetY([-18, 18]);
  }

  return (
    <Modal
      visible={overlay !== null}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      accessibilityLabel={overlay?.title}
      onRequestClose={closeOverlay}
      onShow={showOverlay}
      onDismiss={onDismiss}
    >
      {overlay && (
        <SafeAreaProvider>
          <GestureHandlerRootView style={styles.gestureRoot}>
            <Animated.View style={[styles.backdrop, backdropStyle]}>
              <View
                aria-hidden
                className="flex-1"
                onStartShouldSetResponder={() => true}
                onResponderRelease={closeOverlay}
              />
            </Animated.View>
            <View
              pointerEvents="box-none"
              className={`w-full flex-1 self-center overflow-hidden web:max-w-mobile ${overlay.edge === 'right' ? 'items-end' : 'items-start'}`}
            >
              <GestureDetector
                gesture={swipe}
                touchAction={overlay.edge === 'top' ? 'pan-x' : 'pan-y'}
              >
                <Animated.View
                  onLayout={({ nativeEvent }) => {
                    const { width, height } = nativeEvent.layout;
                    panelLength.set(
                      Math.max(1, overlay.edge === 'top' ? height : width),
                    );
                  }}
                  style={[
                    overlay.edge === 'top' ? styles.top : styles.side,
                    panelStyle,
                  ]}
                >
                  {/* Keep the anchored edge covered while the panel rebounds. */}
                  <View
                    aria-hidden
                    pointerEvents="none"
                    className={edges[overlay.edge].extension}
                  />
                  <SafeAreaView
                    accessibilityViewIsModal
                    onAccessibilityEscape={closeOverlay}
                    edges={edges[overlay.edge].safeArea}
                    className={`border-border bg-surface ${edges[overlay.edge].surface}`}
                  >
                    <View className="gap-4 px-6 pb-8 pt-6">
                      <View className="flex-row items-center gap-3">
                        <Text
                          accessibilityRole="header"
                          className="flex-1 font-manrope-extrabold text-section text-foreground"
                        >
                          {overlay.title}
                        </Text>
                        <Pressable
                          ref={closeButton}
                          accessibilityRole="button"
                          accessibilityLabel={`Zamknij: ${overlay.title}`}
                          onPress={closeOverlay}
                          className="min-h-12 min-w-12 items-center justify-center rounded-control border border-border-strong bg-surface-raised active:opacity-80"
                        >
                          <Feather
                            aria-hidden
                            name="x"
                            size={22}
                            color={colors.foreground}
                          />
                        </Pressable>
                      </View>
                      <Text className="font-manrope text-body text-muted">
                        {overlay.message}
                      </Text>
                    </View>
                  </SafeAreaView>
                </Animated.View>
              </GestureDetector>
            </View>
          </GestureHandlerRootView>
        </SafeAreaProvider>
      )}
    </Modal>
  );
}
