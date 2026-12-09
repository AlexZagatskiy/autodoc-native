import Feather from '@expo/vector-icons/Feather';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useEffect, useRef } from 'react';
import {
  AccessibilityInfo,
  type LayoutRectangle,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN, scheduleOnUI } from 'react-native-worklets';

import carbon from '../../tailwind.theme.cjs';
import { demoImages } from '../data/demo-images';
import { HomeModal, OverlayBackdrop } from './home-modal';
import type { Product } from '../data/product-display';
import { ProductPurchaseFooter } from './product-purchase-footer';
import { ProductReviewSummary } from './product-review-summary';

const { colors } = carbon;
const styles = StyleSheet.create({
  shape: {
    position: 'absolute',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  panel: { width: '100%', maxHeight: '90%' },
});
const cardRadius = parseFloat(carbon.borderRadius.card);
const sheetRadius = parseFloat(carbon.borderRadius.sheet);
const opening = {
  duration: 340,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};
const reviewEntrance = { duration: 450, reduceMotion: ReduceMotion.System };
const closing = {
  duration: 220,
  easing: Easing.in(Easing.quad),
  reduceMotion: ReduceMotion.System,
};
const returnSpring = {
  stiffness: 290,
  damping: 22,
  overshootClamping: true,
  reduceMotion: ReduceMotion.System,
};

export type ProductSelection = {
  product: Product;
  origin: LayoutRectangle | null;
};

function drawerHaptic() {
  if (Platform.OS !== 'web') {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(
      () => undefined,
    );
  }
}

export function ProductDetailsDrawer({
  selection,
  onClose,
  onDismiss,
}: {
  selection: ProductSelection | null;
  onClose: () => void;
  onDismiss?: () => void;
}) {
  const closeButton = useRef<View>(null);
  const stage = useRef<View>(null);
  const panelLayout = useRef<LayoutRectangle>(null);
  const shown = useRef(false);
  const started = useRef(false);

  const frames = useSharedValue<{
    from: LayoutRectangle;
    to: LayoutRectangle;
  } | null>(null);
  const progress = useSharedValue(0);
  const reviewProgress = useSharedValue(0);
  const slide = useSharedValue(0);
  const dismissing = useSharedValue(false);
  const panelHeight = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  const { height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const compact = height < 720;
  const imageHeight = Math.min(148, Math.max(58, height - 560 - bottom));

  useEffect(() => {
    if (selection) return;

    shown.current = false;
    started.current = false;
    panelLayout.current = null;
  }, [selection]);

  const shapeStyle = useAnimatedStyle<ViewStyle>(() => {
    const geometry = frames.get();
    if (reduceMotion || !geometry) return { opacity: 0 };

    const { from, to } = geometry;
    const value = progress.get();
    const radius = interpolate(value, [0, 1], [cardRadius, sheetRadius]);
    const bottomRadius = cardRadius * (1 - value);
    return {
      left: interpolate(value, [0, 1], [from.x, to.x]),
      top: interpolate(value, [0, 1], [from.y, to.y]),
      width: interpolate(value, [0, 1], [from.width, to.width]),
      height: interpolate(value, [0, 1], [from.height, to.height]),
      borderTopLeftRadius: radius,
      borderTopRightRadius: radius,
      borderBottomLeftRadius: bottomRadius,
      borderBottomRightRadius: bottomRadius,
      opacity:
        interpolate(value, [0, 0.22, 1], [0.55, 1, 0.95]) *
        (value < 1 ? 1 - slide.get() : 0),
    };
  });

  const panelStyle = useAnimatedStyle<ViewStyle>(() => ({
    opacity: reduceMotion
      ? 1
      : interpolate(progress.get(), [0.68, 0.98], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: `${reduceMotion ? 0 : slide.get() * 100}%` as const },
    ],
  }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: reduceMotion ? 1 : progress.get() * (1 - slide.get()),
  }));

  function focusCloseButton() {
    const button = closeButton.current;
    if (!button) return;
    if (Platform.OS === 'web') {
      (button as unknown as HTMLElement).focus({ preventScroll: true });
    } else {
      AccessibilityInfo.sendAccessibilityEvent(button, 'focus');
    }
  }

  function beginEntrance() {
    const target = panelLayout.current;
    const container = stage.current;

    if (
      !shown.current ||
      started.current ||
      !selection ||
      !target ||
      !container
    )
      return;
    started.current = true;

    container.measureInWindow((x, y) => {
      if (!shown.current) return;

      const origin = selection.origin;
      const from =
        origin && Number.isFinite(x) && Number.isFinite(y)
          ? { ...origin, x: origin.x - x, y: origin.y - y }
          : { ...target, y: target.y + 32 };

      frames.set({ from, to: target });
      progress.set(
        withTiming(1, opening, (finished) => {
          if (finished && !dismissing.get()) {
            reviewProgress.set(withTiming(1, reviewEntrance));
            scheduleOnRN(focusCloseButton);
          }
        }),
      );
    });
  }

  function showDrawer() {
    dismissing.set(false);
    shown.current = true;
    drawerHaptic();
    beginEntrance();
    if (Platform.OS === 'web') requestAnimationFrame(focusCloseButton);
  }

  function finishDismissal() {
    frames.set(null);
    progress.set(0);
    reviewProgress.set(0);
    slide.set(0);
    drawerHaptic();
    onClose();
  }

  function dismiss() {
    'worklet';
    if (dismissing.get()) return;

    dismissing.set(true);
    slide.set(
      withTiming(1, closing, (finished) => {
        if (finished) scheduleOnRN(finishDismissal);
      }),
    );
  }

  function closeDrawer() {
    scheduleOnUI(dismiss);
  }

  const swipe = Gesture.Pan()
    .activeOffsetY(10)
    .failOffsetX([-18, 18])
    .onUpdate(({ translationY }) => {
      if (!dismissing.get()) {
        slide.set(Math.min(1, Math.max(0, translationY / panelHeight.get())));
      }
    })
    .onEnd(({ translationY, velocityY }, success) => {
      if (!success || dismissing.get()) return;

      if (
        translationY >= Math.min(112, panelHeight.get() * 0.3) ||
        (translationY > 16 && velocityY > 800)
      ) {
        dismiss();
      } else {
        slide.set(withSpring(0, returnSpring));
      }
    })
    .onFinalize((_event, success) => {
      if (!success && !dismissing.get() && slide.get() > 0) {
        slide.set(withSpring(0, returnSpring));
      }
    });

  const product = selection?.product;

  return (
    <HomeModal
      title={product?.name}
      onShow={showDrawer}
      onClose={closeDrawer}
      onDismiss={onDismiss}
    >
      {product && (
        <>
          <OverlayBackdrop
            animatedStyle={backdropStyle}
            onPress={closeDrawer}
          />
          <View
            ref={stage}
            collapsable={false}
            pointerEvents="box-none"
            className="w-full flex-1 justify-end self-center overflow-hidden web:max-w-mobile"
          >
            <Animated.View
              aria-hidden
              pointerEvents="none"
              style={[styles.shape, shapeStyle]}
            />
            <GestureDetector gesture={swipe} touchAction="pan-x">
              <Animated.View
                style={[styles.panel, panelStyle]}
                onLayout={({ nativeEvent }) => {
                  panelLayout.current = nativeEvent.layout;
                  panelHeight.set(Math.max(1, nativeEvent.layout.height));
                  beginEntrance();
                }}
              >
                <SafeAreaView
                  accessibilityViewIsModal
                  onAccessibilityEscape={closeDrawer}
                  edges={['left', 'right', 'bottom']}
                  className="overflow-hidden rounded-t-sheet border-x border-t border-border bg-surface"
                >
                  <View
                    className={`px-4 pb-2 pt-1 ${compact ? 'gap-2' : 'gap-3'}`}
                  >
                    <View>
                      <View
                        className="h-4 items-center justify-center"
                        aria-hidden
                      >
                        <View className="h-1 w-10 rounded-full bg-border-strong" />
                      </View>
                      <View
                        className="rounded-card bg-surface-raised"
                        style={{ height: imageHeight }}
                      >
                        <Image
                          source={demoImages[product.image]}
                          contentFit="contain"
                          style={{ width: '100%', height: '100%' }}
                          accessible={false}
                        />
                      </View>
                    </View>

                    <View className="gap-1">
                      <Text className="font-manrope-semibold text-secondary text-primary">
                        {product.manufacturer}
                      </Text>
                      <Text
                        accessibilityRole="header"
                        className="font-manrope-extrabold text-drawer-title text-foreground"
                      >
                        {product.name}
                      </Text>
                      <Text className="font-manrope text-secondary text-muted">
                        Nr części: {product.partNumber}
                      </Text>
                    </View>
                    <View className="flex-row border-b border-border">
                      <View className="flex-1 items-center justify-center border-b-2 border-primary px-1 pb-2">
                        <Text
                          accessibilityLabel="Opis, wybrana karta"
                          className="text-center font-manrope-bold text-secondary text-foreground"
                        >
                          Opis
                        </Text>
                      </View>
                      <View className="flex-1 items-center justify-center px-1 pb-2">
                        <Text className="text-center font-manrope text-secondary text-muted">
                          Specyfikacja
                        </Text>
                      </View>
                      <View className="flex-1 items-center justify-center px-1 pb-2">
                        <Text className="text-center font-manrope text-secondary text-muted">
                          Opinie
                        </Text>
                      </View>
                    </View>
                    <Text className="font-manrope text-body text-foreground">
                      {product.description}
                    </Text>
                    <ProductReviewSummary
                      counts={product.reviewCounts}
                      progress={reviewProgress}
                    />
                  </View>
                  <ProductPurchaseFooter priceGrosz={product.priceGrosz} />
                </SafeAreaView>
              </Animated.View>
            </GestureDetector>
          </View>
        </>
      )}
    </HomeModal>
  );
}
