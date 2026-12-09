import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import {
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  type LayoutChangeEvent,
  type LayoutRectangle,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import carbon from '../../tailwind.theme.cjs';

const { colors } = carbon;
const motion = { duration: 250, reduceMotion: ReduceMotion.System };
const bannerMotion = {
  ...motion,
  duration: 500,
  easing: Easing.out(Easing.cubic),
};
const entryRatio = 0.25;
const entranceDelay = 100;
const benefitStagger = 105;
const observeOnWeb =
  Platform.OS === 'web' && typeof IntersectionObserver !== 'undefined';

type AppearanceProps = {
  ref: Ref<View>;
  appeared: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
};

export function useFirstScrollAppearance(
  viewport: RefObject<{ offset: number; height: number }>,
) {
  const [appeared, setAppeared] = useState(false);
  const layout = useRef<LayoutRectangle>(null);
  const element = useRef<View>(null);
  const tracksScroll = !appeared && !observeOnWeb;

  useEffect(() => {
    if (!observeOnWeb || !element.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= entryRatio) {
          setAppeared(true);
          observer.disconnect();
        }
      },
      { threshold: entryRatio },
    );
    observer.observe(element.current as unknown as Element);
    return () => observer.disconnect();
  }, []);

  function checkVisibility() {
    const { offset, height } = viewport.current;
    const section = layout.current;
    if (!tracksScroll || !section || section.height === 0 || height === 0)
      return;

    const visibleHeight =
      Math.min(section.y + section.height, offset + height) -
      Math.max(section.y, offset);
    if (visibleHeight >= section.height * entryRatio) setAppeared(true);
  }

  const viewProps: AppearanceProps = {
    ref: element,
    appeared,
    onLayout: tracksScroll
      ? ({ nativeEvent }) => {
          layout.current = nativeEvent.layout;
          checkVisibility();
        }
      : undefined,
  };
  return { viewProps, tracksScroll, checkVisibility };
}

function useEntranceStyle(appeared: boolean, stagger: number) {
  const delay = entranceDelay + stagger;
  const reduceMotion = useReducedMotion();

  return useAnimatedStyle(() => {
    if (reduceMotion) return { opacity: 1, transform: [{ translateY: 0 }] };
    if (!appeared) return { opacity: 0, transform: [{ translateY: 6 }] };

    return {
      opacity: withDelay(delay, withTiming(1, motion), ReduceMotion.System),
      transform: [
        {
          translateY: withDelay(
            delay,
            withTiming(0, motion),
            ReduceMotion.System,
          ),
        },
      ],
    };
  });
}

const highlights = [
  { icon: 'truck', label: 'Szybka dostawa' },
  { icon: 'shield', label: 'Gwarancja jakości' },
  { icon: 'refresh-cw', label: '30 dni na zwrot' },
  { icon: 'tool', label: 'Wsparcie ekspertów' },
] as const;

const benefits = [
  {
    icon: 'shield',
    title: 'Części dopasowane do Twojego auta',
    description: 'Polecamy części pasujące do pojazdu wybranego w garażu.',
  },
  {
    icon: 'award',
    title: 'Sprawdzeni producenci',
    description: 'Części od znanych producentów w jednym miejscu.',
  },
  {
    icon: 'truck',
    title: 'Szybka i wygodna dostawa',
    description: 'Zamówione części trafiają prosto pod wskazany adres.',
  },
  {
    icon: 'refresh-cw',
    title: 'Bezproblemowy zwrot',
    description: 'Na zwrot części masz 30 dni.',
  },
] as const;

export function BenefitStrip({ compact }: { compact: boolean }) {
  return (
    <View className="flex-row flex-wrap border-y border-border py-2">
      {highlights.map(({ icon, label }) => (
        <View
          key={label}
          className={`items-center gap-2 p-2 ${compact ? 'w-1/2' : 'w-1/4'}`}
        >
          <Feather aria-hidden name={icon} size={22} color={colors.success} />
          <Text className="text-center font-manrope text-secondary text-foreground">
            {label}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function MarketingBanner({
  ref,
  appeared,
  compact,
  onLayout,
}: AppearanceProps & { compact: boolean }) {
  const reduceMotion = useReducedMotion();
  const slideStyle = useAnimatedStyle(() => {
    let translateX: `${number}%` = '100%';
    if (reduceMotion) {
      translateX = '0%';
    } else if (appeared) {
      translateX = withDelay(
        entranceDelay,
        withTiming('0%' as const, bannerMotion),
        ReduceMotion.System,
      );
    }

    return { transform: [{ translateX }] };
  });

  return (
    <View ref={ref} onLayout={onLayout} className="overflow-hidden">
      <Animated.View style={slideStyle}>
        <View
          className={`overflow-hidden rounded-card border border-border bg-surface ${compact ? '' : 'flex-row-reverse'}`}
        >
          <View className={compact ? 'h-40' : 'w-2/5'}>
            <Image
              source={require('../../assets/demo/brake-banner.jpg')}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition={compact ? 'center' : { left: '68%', top: '50%' }}
              accessible={false}
            />
          </View>
          <View className="flex-1 gap-3 p-4">
            <Text
              accessibilityRole="header"
              className="font-manrope-bold text-section text-foreground"
            >
              Zadbaj o swoje auto na każdą trasę
            </Text>
            <Text className="font-manrope text-secondary text-muted">
              Sprawdzone części do codziennych dojazdów i dłuższych tras.
            </Text>
            <Pressable
              accessibilityRole="button"
              className="min-h-12 flex-row items-center gap-2 self-start rounded-card bg-primary px-3 py-2 active:opacity-80"
            >
              <Text className="shrink font-manrope-bold text-body text-on-primary">
                Zobacz promocje
              </Text>
              <Feather
                aria-hidden
                name="arrow-right"
                size={18}
                color={colors['on-primary']}
              />
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

function BenefitRow({
  benefit,
  appeared,
  index,
}: {
  benefit: (typeof benefits)[number];
  appeared: boolean;
  index: number;
}) {
  const { icon, title, description } = benefit;
  const entranceStyle = useEntranceStyle(appeared, index * benefitStagger);

  return (
    <Animated.View style={entranceStyle}>
      <View
        className={`flex-row items-start gap-3 py-3 ${index ? 'border-t border-border' : ''}`}
      >
        <View className="h-12 w-12 items-center justify-center rounded-control border border-border bg-surface">
          <Feather aria-hidden name={icon} size={22} color={colors.success} />
        </View>
        <View className="flex-1 gap-1">
          <Text className="font-manrope-bold text-card-title text-foreground">
            {title}
          </Text>
          <Text className="font-manrope text-secondary text-muted">
            {description}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

export function BenefitDetails({
  ref,
  appeared,
  onLayout,
  children,
}: AppearanceProps & { children: ReactNode }) {
  return (
    <View ref={ref} onLayout={onLayout} className="gap-2">
      {children}
      <View>
        {benefits.map((benefit, index) => (
          <BenefitRow
            key={benefit.title}
            benefit={benefit}
            appeared={appeared}
            index={index}
          />
        ))}
      </View>
    </View>
  );
}
