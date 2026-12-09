import Feather from '@expo/vector-icons/Feather';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import carbon from '../../tailwind.theme.cjs';

const { colors } = carbon;

const navigation = [
  { icon: 'menu', label: 'Menu' },
  { icon: 'shopping-cart', label: 'Koszyk' },
  { icon: 'user', label: 'Konto' },
] as const;

const benefits = [
  { icon: 'truck', label: 'Szybka dostawa' },
  { icon: 'shield', label: 'Gwarancja jakości' },
  { icon: 'refresh-cw', label: '30 dni na zwrot' },
  { icon: 'tool', label: 'Wsparcie ekspertów' },
] as const;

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

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1" edges={['top', 'left', 'right']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 py-4"
      >
        <View className="flex-row items-center justify-between">
          <Wordmark />
          <View
            aria-hidden
            className="min-h-12 min-w-12 items-center justify-center rounded-control border border-border-strong bg-surface"
          >
            <Feather name="phone" size={22} color={colors.foreground} />
          </View>
        </View>

        <View className="gap-2">
          <Text
            accessibilityRole="header"
            className="font-manrope-semibold text-secondary text-muted"
          >
            Twój garaż
          </Text>
          <View
            aria-hidden
            className="min-h-20 flex-row items-center gap-4 rounded-card border border-border bg-surface p-3"
          >
            <View className="h-12 w-20 rounded-control bg-surface-raised" />
            <View className="flex-1 gap-2">
              <View className="h-3 w-3/4 rounded bg-surface-raised" />
              <View className="h-2 w-1/2 rounded bg-surface-raised" />
            </View>
            <Feather name="chevron-down" size={22} color={colors.primary} />
          </View>
        </View>

        <View className="min-h-12 flex-row items-center gap-3 rounded-card border border-border-strong bg-surface-raised px-3 py-2">
          <Feather aria-hidden name="search" size={22} color={colors.primary} />
          <Text className="flex-1 font-manrope text-body text-muted">
            Szukaj części lub numeru OEM
          </Text>
        </View>

        <View className="gap-2">
          <SectionHeading>Popularne kategorie</SectionHeading>
          <View aria-hidden className="gap-2">
            {Array.from({ length: 5 }, (_, row) => (
              <View
                key={row}
                className="h-14 flex-row items-center gap-3 rounded-card border border-border bg-surface px-3"
              >
                <View className="h-8 w-12 rounded-control bg-surface-raised" />
                <View className="h-3 w-1/3 rounded bg-surface-raised" />
              </View>
            ))}
          </View>
        </View>

        <View className="gap-2">
          <SectionHeading>Polecane do Twojego auta</SectionHeading>
          <View aria-hidden className="flex-row gap-3">
            {[0, 1].map((card) => (
              <View
                key={card}
                className="flex-1 gap-3 rounded-card border border-border bg-surface p-3"
              >
                <View className="h-20 rounded-control bg-surface-raised" />
                <View className="h-3 w-3/4 rounded bg-surface-raised" />
                <View className="h-3 w-1/2 rounded bg-surface-raised" />
              </View>
            ))}
          </View>
        </View>

        <View className="flex-row flex-wrap border-y border-border py-2">
          {benefits.map(({ icon, label }) => (
            <View key={label} className="w-1/2 items-center gap-2 p-2">
              <Feather
                aria-hidden
                name={icon}
                size={22}
                color={colors.success}
              />
              <Text className="text-center font-manrope text-secondary text-foreground">
                {label}
              </Text>
            </View>
          ))}
        </View>

        <View className="min-h-32 justify-center rounded-card border border-border bg-surface p-4">
          <Text
            accessibilityRole="header"
            className="font-manrope-bold text-section text-foreground"
          >
            Zadbaj o swoje auto na każdą trasę
          </Text>
        </View>

        <View className="gap-2">
          <SectionHeading>Dlaczego AutoParts?</SectionHeading>
          <View
            aria-hidden
            className="h-20 rounded-card border border-border bg-surface"
          />
        </View>

        <View className="gap-2 border-t border-border pt-4">
          <Wordmark />
          <Text className="font-manrope text-body text-muted">
            Części samochodowe online
          </Text>
          <Text
            accessibilityRole="header"
            className="font-manrope-bold text-card-title text-foreground"
          >
            Pomoc
          </Text>
        </View>
      </ScrollView>

      <SafeAreaView
        className="border-t border-border bg-surface"
        edges={['bottom']}
      >
        <View className="flex-row gap-2 px-4 py-2">
          {navigation.map(({ icon, label }) => {
            const isCart = icon === 'shopping-cart';

            return (
              <View
                key={label}
                className={`min-h-12 flex-1 items-center justify-center gap-1 p-2 ${isCart ? 'rounded-full bg-primary' : ''}`}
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
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}
