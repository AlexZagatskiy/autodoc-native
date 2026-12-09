import Feather from '@expo/vector-icons/Feather';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import {
  AccessibilityInfo,
  type LayoutRectangle,
  Platform,
  Pressable,
  Text,
  View,
} from 'react-native';

import carbon from '../../tailwind.theme.cjs';
import { demoImages } from '../data/demo-images';
import demo from '../data/demo.json';

const { colors } = carbon;

type Vehicle = (typeof demo.vehicles)[number];

function VehicleSummary({ vehicle }: { vehicle: Vehicle }) {
  return (
    <>
      <View className="h-12 w-20">
        <Image
          accessibilityIgnoresInvertColors
          style={{ width: '100%', height: '100%' }}
          source={demoImages[vehicle.image]}
          contentFit="contain"
        />
      </View>
      <View className="flex-1 gap-1">
        <Text className="font-manrope-bold text-card-title text-foreground">
          {vehicle.name}
        </Text>
        <Text className="font-manrope text-secondary text-muted">
          {vehicle.engine} / {vehicle.year} / {vehicle.powerKw} kW
        </Text>
      </View>
    </>
  );
}

export function GaragePicker({
  vehicle,
  onSelect,
}: {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [anchor, setAnchor] = useState<LayoutRectangle>();
  const trigger = useRef<View>(null);

  function selectVehicle(nextVehicle: Vehicle) {
    setExpanded(false);

    if (Platform.OS === 'web') {
      trigger.current?.focus();
    }

    if (nextVehicle.id !== vehicle.id) {
      onSelect(nextVehicle);
      if (Platform.OS !== 'web') {
        AccessibilityInfo.announceForAccessibility(
          `Wybrano pojazd: ${nextVehicle.name}`,
        );
        void Haptics.selectionAsync().catch(() => undefined);
      }
    }
  }

  return (
    <>
      <View
        className="gap-2"
        onLayout={({ nativeEvent }) => setAnchor(nativeEvent.layout)}
      >
        <Text
          accessibilityRole="header"
          className="font-manrope-semibold text-secondary text-muted"
        >
          Twój garaż
        </Text>
        <Pressable
          ref={trigger}
          accessibilityRole="button"
          accessibilityLabel={`Wybierz pojazd. Aktualny pojazd: ${vehicle.name}, ${vehicle.engine}, ${vehicle.year}, ${vehicle.powerKw} kW`}
          aria-expanded={expanded}
          onPress={() => setExpanded((open) => !open)}
          className="min-h-20 flex-row items-center gap-3 rounded-card border border-border-strong bg-surface p-3 active:bg-surface-raised"
        >
          <VehicleSummary vehicle={vehicle} />
          <Feather
            aria-hidden
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={22}
            color={colors.primary}
          />
        </Pressable>

        {Platform.OS === 'web' && (
          <Text aria-live="polite" className="sr-only">
            Wybrano pojazd: {vehicle.name}
          </Text>
        )}
      </View>

      {/* Keep the panel inside the scroll content's touch bounds. */}
      {expanded && anchor && (
        <View
          className="absolute z-10 overflow-hidden rounded-card border border-border-strong bg-surface"
          style={{
            top: anchor.y + anchor.height + 8,
            left: anchor.x,
            width: anchor.width,
          }}
        >
          {demo.vehicles.map((option) => {
            const selected = option.id === vehicle.id;
            const selectionState =
              Platform.OS === 'web'
                ? { 'aria-current': selected }
                : { accessibilityState: { selected } };

            return (
              <Pressable
                key={option.id}
                accessibilityRole="button"
                {...selectionState}
                onPress={() => selectVehicle(option)}
                className="min-h-12 flex-row items-center gap-3 border-b border-border p-3 active:bg-surface-raised"
              >
                <VehicleSummary vehicle={option} />
                {selected && (
                  <Feather
                    aria-hidden
                    name="check"
                    size={20}
                    color={colors.primary}
                  />
                )}
              </Pressable>
            );
          })}
          <Pressable
            accessibilityRole="button"
            className="min-h-12 flex-row items-center gap-3 px-3 py-2 active:bg-surface-raised"
          >
            <Feather aria-hidden name="plus" size={20} color={colors.primary} />
            <Text className="font-manrope-bold text-body text-foreground">
              Dodaj pojazd
            </Text>
          </Pressable>
        </View>
      )}
    </>
  );
}
