import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import carbon from '../../tailwind.theme.cjs';
import { demoImages } from '../data/demo-images';
import demo from '../data/demo.json';

const { colors } = carbon;
const motion = { duration: 220, reduceMotion: ReduceMotion.System };

type Category = (typeof demo.categories)[number];

const styles = StyleSheet.create({
  panel: {
    overflow: 'hidden',
  },
});

function CategoryRow({ category }: { category: Category }) {
  const [expanded, setExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);

  const panelStyle = useAnimatedStyle(() => ({
    height: withTiming(expanded ? contentHeight : 0, motion),
  }));
  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: withTiming(expanded ? '90deg' : '0deg', motion) }],
  }));

  return (
    <View className="overflow-hidden rounded-card border border-border bg-surface">
      <Pressable
        accessibilityRole="button"
        aria-expanded={expanded}
        onPress={() => setExpanded((open) => !open)}
        className="min-h-16 flex-row items-center gap-3 px-3 py-2 active:bg-surface-raised"
      >
        <View className="h-10 w-16">
          <Image
            accessibilityIgnoresInvertColors
            contentFit="contain"
            source={demoImages[category.image]}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <View className="min-w-0 flex-1 gap-1">
          <Text
            numberOfLines={1}
            className="font-manrope-bold text-card-title text-foreground"
          >
            {category.name}
          </Text>
          <Text
            numberOfLines={1}
            className="font-manrope text-secondary text-muted"
          >
            {category.summary}
          </Text>
        </View>
        <Animated.View aria-hidden style={chevronStyle}>
          <Feather name="chevron-right" size={22} color={colors.primary} />
        </Animated.View>
      </Pressable>

      <Animated.View aria-hidden={!expanded} style={[styles.panel, panelStyle]}>
        <View
          onLayout={({ nativeEvent }) =>
            setContentHeight(nativeEvent.layout.height)
          }
          className="absolute inset-x-0 top-0 gap-2 border-t border-border px-4 py-3"
        >
          {category.subcategories.map((name) => (
            <Text
              key={name}
              numberOfLines={1}
              className="font-manrope text-body text-foreground"
            >
              {name}
            </Text>
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

export function CategoryAccordion() {
  return (
    <View className="gap-2">
      {demo.categories.map((category) => (
        <CategoryRow key={category.id} category={category} />
      ))}
    </View>
  );
}
