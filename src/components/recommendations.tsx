import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import carbon from '../../tailwind.theme.cjs';
import { demoImages } from '../data/demo-images';
import demo from '../data/demo.json';
import {
  countFormat,
  getReviewSummary,
  priceFormat,
  type Product,
  ratingFormat,
} from '../data/product-display';

const { colors } = carbon;
const cardGap = 12;
const nextCardPreview = 12;
const minimumCardWidth = 128;
const carouselFade = FadeIn.duration(200).reduceMotion(ReduceMotion.System);

type OpenProduct = (product: Product, card: View) => void;

function ProductCard({
  product,
  width,
  onOpen,
}: {
  product: Product;
  width: number;
  onOpen: OpenProduct;
}) {
  const card = useRef<View>(null);
  const { total: reviewCount, average } = getReviewSummary(
    product.reviewCounts,
  );
  const rating = average === null ? null : ratingFormat.format(average);

  return (
    <Pressable
      ref={card}
      accessibilityRole="button"
      accessibilityHint="Otwiera szczegóły produktu"
      onPress={() => {
        if (card.current) onOpen(product, card.current);
      }}
      className="gap-2 rounded-card border border-border bg-surface p-3 active:bg-surface-raised"
      style={{ width }}
    >
      <View className="h-20 rounded-control bg-surface-raised">
        <Image
          accessibilityIgnoresInvertColors
          style={{ width: '100%', height: '100%' }}
          source={demoImages[product.image]}
          contentFit="contain"
        />
      </View>
      <View className="flex-1 gap-1">
        <Text className="font-manrope-semibold text-meta text-muted">
          {product.manufacturer}
        </Text>
        <Text className="font-manrope-bold text-card-title text-foreground">
          {product.name}
        </Text>
      </View>
      <Text className="font-manrope-extrabold text-price text-foreground">
        {priceFormat.format(product.priceGrosz / 100)}
      </Text>
      <View className="flex-row items-start gap-1">
        <Feather aria-hidden name="star" size={16} color={colors.primary} />
        <Text
          accessibilityLabel={
            rating
              ? `Ocena ${rating} na 5. Liczba opinii: ${reviewCount}`
              : undefined
          }
          className="flex-1 font-manrope text-meta text-muted"
        >
          {rating
            ? `${rating} (${countFormat.format(reviewCount)})`
            : 'Brak opinii'}
        </Text>
      </View>
    </Pressable>
  );
}

export function Recommendations({
  vehicleId,
  onOpen,
}: {
  vehicleId: string;
  onOpen: OpenProduct;
}) {
  const [viewportWidth, setViewportWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  const products = demo.products.filter((product) =>
    product.vehicleIds.includes(vehicleId),
  );

  const cardWidth = Math.min(
    viewportWidth,
    Math.max(
      minimumCardWidth * fontScale,
      Math.floor((viewportWidth - 2 * cardGap - nextCardPreview) / 2),
    ),
  );

  return (
    <View
      onLayout={(event) => setViewportWidth(event.nativeEvent.layout.width)}
    >
      <Animated.View key={vehicleId} entering={carouselFade}>
        {products.length === 0 && (
          <Text className="font-manrope text-body text-muted">
            Brak polecanych części do tego pojazdu.
          </Text>
        )}
        {cardWidth > 0 && products.length > 0 && (
          <ScrollView
            horizontal
            tabIndex={0}
            accessibilityLabel="Polecane części"
            contentContainerClassName="gap-3"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                width={cardWidth}
                onOpen={onOpen}
              />
            ))}
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
}
