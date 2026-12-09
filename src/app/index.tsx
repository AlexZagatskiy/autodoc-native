import Feather from '@expo/vector-icons/Feather';
import {
  type ComponentRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  Alert,
  type LayoutRectangle,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import carbon from '../../tailwind.theme.cjs';
import { CategoryAccordion } from '../components/category-accordion';
import { GaragePicker } from '../components/garage-picker';
import {
  BenefitDetails,
  BenefitStrip,
  MarketingBanner,
  useFirstScrollAppearance,
} from '../components/home-marketing';
import { NavigationOverlay } from '../components/navigation-overlay';
import {
  ProductDetailsDrawer,
  type ProductSelection,
} from '../components/product-details-drawer';
import { Recommendations } from '../components/recommendations';
import demo from '../data/demo.json';
import type { Product } from '../data/product-display';

const { colors } = carbon;
const initialVehicle =
  demo.vehicles.find(({ id }) => id === demo.defaultVehicleId) ??
  demo.vehicles[0];

const navigation = [
  {
    icon: 'menu',
    title: 'Menu',
    edge: 'left',
    message: 'Tu pojawią się opcje nawigacji.',
  },
  {
    icon: 'shopping-cart',
    title: 'Koszyk',
    edge: 'top',
    message: 'Tu pojawią się produkty dodane do koszyka.',
  },
  {
    icon: 'user',
    title: 'Konto',
    edge: 'right',
    message: 'Tu pojawią się opcje konta.',
  },
] as const;

type NavigationItem = (typeof navigation)[number];
type ActiveOverlay =
  | { kind: 'navigation'; item: NavigationItem }
  | { kind: 'product'; selection: ProductSelection };

const { phone, phoneDisplay } = demo.contact;
const callLabel = `Zadzwoń do nas: ${phoneDisplay}`;
const footerLinks = [
  { title: 'Pomoc', links: ['Dostawa', 'Zwroty', 'Reklamacje', 'Kontakt'] },
  {
    title: 'O nas',
    links: ['O AutoParts', 'Regulamin', 'Polityka prywatności'],
  },
];

function callSupport() {
  void Linking.openURL(`tel:${phone}`).catch(() => {
    Alert.alert('Połączenie niedostępne', phoneDisplay);
  });
}

function BrandMark() {
  return (
    <View aria-hidden className="flex-row gap-1">
      <View className="h-5 w-1.5 -skew-x-12 bg-primary" />
      <View className="h-5 w-1.5 -skew-x-12 bg-primary" />
    </View>
  );
}

function Wordmark() {
  return (
    <View className="flex-row items-center gap-2">
      <BrandMark />
      <Text className="font-manrope-extrabold text-section text-foreground">
        AutoParts
      </Text>
    </View>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <View className="flex-row items-center gap-2">
      <BrandMark />
      <Text
        accessibilityRole="header"
        className="flex-1 font-manrope-bold text-section text-foreground"
      >
        {children}
      </Text>
    </View>
  );
}

function HomeFooter({ compact }: { compact: boolean }) {
  return (
    <View className="gap-4 border-t border-border pt-4">
      <View className="gap-2">
        <Wordmark />
        <Text className="font-manrope text-body text-muted">
          Części samochodowe online
        </Text>
      </View>
      <View className="gap-2">
        <Text
          accessibilityRole="header"
          className="font-manrope-bold text-card-title text-foreground"
        >
          Wsparcie
        </Text>
        <Text className="font-manrope text-body text-muted">
          {phoneDisplay}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={callLabel}
          onPress={callSupport}
          className="min-h-12 flex-row items-center justify-center gap-2 rounded-card bg-primary px-3 py-2 active:opacity-80"
        >
          <Feather
            aria-hidden
            name="phone"
            size={20}
            color={colors['on-primary']}
          />
          <Text className="shrink font-manrope-bold text-body text-on-primary">
            Zadzwoń do nas
          </Text>
        </Pressable>
      </View>
      <View className={compact ? 'gap-4' : 'flex-row gap-4'}>
        {footerLinks.map(({ title, links }) => (
          <View key={title} className={compact ? undefined : 'min-w-0 flex-1'}>
            <Text
              accessibilityRole="header"
              className="font-manrope-bold text-card-title text-foreground"
            >
              {title}
            </Text>
            {links.map((label) => (
              <Pressable
                key={label}
                accessibilityRole="link"
                className="min-h-12 flex-row items-center gap-2 border-b border-border py-2 active:bg-surface-raised"
              >
                <Text className="flex-1 font-manrope text-body text-foreground">
                  {label}
                </Text>
                <Feather
                  aria-hidden
                  name="chevron-right"
                  size={18}
                  color={colors.muted}
                />
              </Pressable>
            ))}
          </View>
        ))}
      </View>
      <Text className="font-manrope text-secondary text-muted">
        © {new Date().getFullYear()} AutoParts
      </Text>
    </View>
  );
}

export default function HomeScreen() {
  const [vehicle, setVehicle] = useState(initialVehicle);
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay | null>(
    null,
  );
  const navigationButtons = useRef<
    Partial<Record<NavigationItem['title'], View | null>>
  >({});
  const opener = useRef<View>(null);
  const home = useRef<ComponentRef<typeof SafeAreaView>>(null);

  const viewport = useRef({ offset: 0, height: 0 });
  const benefits = useFirstScrollAppearance(viewport);
  const banner = useFirstScrollAppearance(viewport);
  const tracksScroll = benefits.tracksScroll || banner.tracksScroll;
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 390 || fontScale > 1.2;

  const restoreOpenerFocus = useCallback(() => {
    const button = opener.current;
    opener.current = null;
    if (!button) return;

    if (Platform.OS === 'web') {
      (button as unknown as HTMLElement).focus({ preventScroll: true });
    } else {
      AccessibilityInfo.sendAccessibilityEvent(button, 'focus');
    }
  }, []);

  useLayoutEffect(() => {
    if (Platform.OS === 'web' && home.current) {
      (home.current as unknown as HTMLElement).inert = activeOverlay !== null;
    }
  }, [activeOverlay]);

  useEffect(() => {
    if (Platform.OS !== 'android' || activeOverlay !== null || !opener.current)
      return;

    const frame = requestAnimationFrame(restoreOpenerFocus);
    return () => cancelAnimationFrame(frame);
  }, [activeOverlay, restoreOpenerFocus]);

  function openOverlay(item: NavigationItem) {
    if (activeOverlay || opener.current) return;
    opener.current = navigationButtons.current[item.title] ?? null;
    setActiveOverlay({ kind: 'navigation', item });
  }

  function openProduct(product: Product, card: View) {
    if (activeOverlay || opener.current) return;
    opener.current = card;

    function display(origin: LayoutRectangle | null) {
      setActiveOverlay({ kind: 'product', selection: { product, origin } });
    }

    if (Platform.OS === 'web') {
      const { x, y, width, height } = (
        card as unknown as HTMLElement
      ).getBoundingClientRect();
      display({ x, y, width, height });
      return;
    }

    let opened = false;
    const fallback = setTimeout(() => {
      opened = true;
      display(null);
    }, 120);

    card.measureInWindow((x, y, width, height) => {
      if (opened) return;
      opened = true;
      clearTimeout(fallback);
      const measured =
        [x, y, width, height].every(Number.isFinite) && width > 0 && height > 0;
      display(measured ? { x, y, width, height } : null);
    });
  }

  const navigationOverlay =
    activeOverlay?.kind === 'navigation' ? activeOverlay.item : null;
  const productSelection =
    activeOverlay?.kind === 'product' ? activeOverlay.selection : null;
  const afterDismiss =
    Platform.OS === 'android' ? undefined : restoreOpenerFocus;

  function closeOverlay() {
    setActiveOverlay(null);
  }

  function checkAppearances() {
    benefits.checkVisibility();
    banner.checkVisibility();
  }

  return (
    <>
      <SafeAreaView
        ref={home}
        aria-hidden={activeOverlay !== null}
        pointerEvents={activeOverlay ? 'none' : 'auto'}
        className="flex-1"
        edges={['top', 'left', 'right']}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-6 px-4 py-4"
          onLayout={({ nativeEvent }) => {
            viewport.current.height = nativeEvent.layout.height;
            checkAppearances();
          }}
          onScroll={
            !tracksScroll
              ? undefined
              : ({ nativeEvent }) => {
                  viewport.current.offset = nativeEvent.contentOffset.y;
                  viewport.current.height =
                    nativeEvent.layoutMeasurement.height;
                  checkAppearances();
                }
          }
          scrollEventThrottle={16}
        >
          <View className="flex-row items-center justify-between">
            <Wordmark />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={callLabel}
              onPress={callSupport}
              className="min-h-12 min-w-12 items-center justify-center rounded-control border border-border-strong bg-surface active:bg-surface-raised"
            >
              <Feather
                aria-hidden
                name="phone"
                size={22}
                color={colors.foreground}
              />
            </Pressable>
          </View>

          <GaragePicker vehicle={vehicle} onSelect={setVehicle} />

          <View className="min-h-12 flex-row items-center gap-3 rounded-card border border-border-strong bg-surface-raised px-3 py-2">
            <Feather
              aria-hidden
              name="search"
              size={22}
              color={colors.primary}
            />
            <Text className="flex-1 font-manrope text-body text-muted">
              Szukaj części lub numeru OEM
            </Text>
          </View>

          <View className="gap-2">
            <SectionHeading>Popularne kategorie</SectionHeading>
            <CategoryAccordion />
          </View>

          <View className="gap-2">
            <SectionHeading>Polecane do Twojego auta</SectionHeading>
            <Recommendations vehicleId={vehicle.id} onOpen={openProduct} />
          </View>

          <BenefitStrip compact={compact} />

          <MarketingBanner compact={compact} {...banner.viewProps} />

          <BenefitDetails {...benefits.viewProps}>
            <SectionHeading>Dlaczego AutoParts?</SectionHeading>
          </BenefitDetails>

          <HomeFooter compact={compact} />
        </ScrollView>

        <SafeAreaView
          className="rounded-t-sheet border-x border-t border-navigation-border bg-surface"
          edges={['bottom']}
        >
          <View className="flex-row gap-2 px-4 py-2">
            {navigation.map((item) => {
              const { icon, title } = item;
              const isCart = icon === 'shopping-cart';

              return (
                <Pressable
                  key={title}
                  ref={(button) => {
                    navigationButtons.current[title] = button;
                  }}
                  accessibilityRole="button"
                  aria-expanded={navigationOverlay?.title === title}
                  disabled={activeOverlay !== null}
                  onPress={() => openOverlay(item)}
                  className={`min-h-12 flex-1 items-center justify-center gap-1 p-2 active:opacity-80 ${isCart ? 'rounded-full bg-primary' : ''}`}
                >
                  <Feather
                    aria-hidden
                    name={icon}
                    size={24}
                    color={isCart ? colors['on-primary'] : colors.foreground}
                  />
                  <Text
                    className={`text-center font-manrope-bold text-secondary ${isCart ? 'text-on-primary' : 'text-foreground'}`}
                  >
                    {title}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </SafeAreaView>
      </SafeAreaView>
      <NavigationOverlay
        overlay={navigationOverlay}
        onClose={closeOverlay}
        onDismiss={afterDismiss}
      />
      <ProductDetailsDrawer
        selection={productSelection}
        onClose={closeOverlay}
        onDismiss={afterDismiss}
      />
    </>
  );
}
