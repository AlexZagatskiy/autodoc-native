import Feather from '@expo/vector-icons/Feather';
import { Text, View, type ViewStyle } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useReducedMotion,
} from 'react-native-reanimated';

import carbon from '../../tailwind.theme.cjs';
import {
  countFormat,
  getReviewSummary,
  type Product,
  ratingFormat,
} from '../data/product-display';

const { colors } = carbon;
const percentFormat = new Intl.NumberFormat('pl-PL', {
  style: 'percent',
  maximumFractionDigits: 1,
});

function ReviewBar({
  rating,
  share,
  progress,
}: {
  rating: number;
  share: number;
  progress: SharedValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const fill = useAnimatedStyle<ViewStyle>(() => ({
    width: `${share * (reduceMotion ? 1 : progress.get()) * 100}%` as const,
  }));
  const percentage = percentFormat.format(share);

  return (
    <View className="flex-row items-center gap-2">
      <View aria-hidden className="w-7 flex-row items-center gap-1">
        <Text className="font-manrope-semibold text-meta text-foreground">
          {rating}
        </Text>
        <Feather name="star" size={12} color={colors.primary} />
      </View>
      <View
        aria-hidden
        className="h-2 flex-1 overflow-hidden rounded-full bg-surface-raised"
      >
        <Animated.View style={fill}>
          <View className="h-2 rounded-full bg-success" />
        </Animated.View>
      </View>
      <Text
        accessibilityLabel={`Ocena ${rating} na 5: ${percentage} opinii`}
        className="min-w-12 text-right font-manrope text-meta text-foreground"
      >
        {percentage}
      </Text>
    </View>
  );
}

export function ProductReviewSummary({
  counts,
  progress,
}: {
  counts: Product['reviewCounts'];
  progress: SharedValue<number>;
}) {
  const { average, total, distribution } = getReviewSummary(counts);
  const rating = average === null ? null : ratingFormat.format(average);
  const reviewCount = countFormat.format(total);

  return (
    <View className="gap-1 border-t border-border pt-2">
      <Text
        accessibilityRole="header"
        className="font-manrope-bold text-section text-foreground"
      >
        Opinie klientów
      </Text>
      <View className="flex-row items-center gap-3">
        <View className="w-24 shrink items-start gap-1">
          <View className="flex-row flex-wrap items-center gap-1">
            <Feather aria-hidden name="star" size={18} color={colors.primary} />
            <Text
              accessibilityLabel={
                rating ? `Średnia ocena ${rating} na 5` : 'Brak opinii'
              }
              className="font-manrope-extrabold text-price text-foreground"
            >
              {rating ?? '—'}
            </Text>
            <Text aria-hidden className="font-manrope text-meta text-muted">
              / 5
            </Text>
          </View>
          <Text
            accessibilityLabel={`Liczba opinii: ${reviewCount}`}
            className="font-manrope text-meta text-muted"
          >
            {reviewCount} opinii
          </Text>
        </View>
        <View className="min-w-0 flex-1 gap-0.5 border-l border-border pl-3">
          {distribution.map(({ rating, share }) => (
            <ReviewBar
              key={rating}
              rating={rating}
              share={share}
              progress={progress}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
