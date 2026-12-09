import Feather from '@expo/vector-icons/Feather';
import { Pressable, Text, View } from 'react-native';

import carbon from '../../tailwind.theme.cjs';
import { priceFormat } from '../data/product-display';

const { colors } = carbon;

export function ProductPurchaseFooter({ priceGrosz }: { priceGrosz: number }) {
  const price = priceFormat.format(priceGrosz / 100);

  return (
    <View className="gap-2 border-t border-border bg-surface p-4 pt-2">
      <View className="flex-row items-center justify-between gap-3">
        <View className="min-w-0 flex-1">
          <Text className="font-manrope text-meta text-muted">
            Cena za sztukę
          </Text>
          <Text className="font-manrope-extrabold text-price text-foreground">
            {price}
          </Text>
        </View>
        <View className="flex-row items-center overflow-hidden rounded-control border border-border-strong bg-surface-raised">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zmniejsz ilość"
            className="min-h-12 min-w-12 items-center justify-center active:bg-surface"
          >
            <Feather
              aria-hidden
              name="minus"
              size={18}
              color={colors.foreground}
            />
          </Pressable>
          <Text
            accessibilityLabel="Ilość: 1"
            className="px-1 text-center font-manrope-bold text-body text-foreground"
          >
            1
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zwiększ ilość"
            className="min-h-12 min-w-12 items-center justify-center active:bg-surface"
          >
            <Feather
              aria-hidden
              name="plus"
              size={18}
              color={colors.foreground}
            />
          </Pressable>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        className="min-h-12 flex-row items-center justify-center gap-2 rounded-card bg-primary px-3 py-2 active:opacity-80"
      >
        <Feather
          aria-hidden
          name="shopping-cart"
          size={20}
          color={colors['on-primary']}
        />
        <Text className="shrink text-center font-manrope-bold text-body text-on-primary">
          Dodaj do koszyka
        </Text>
      </Pressable>
    </View>
  );
}
