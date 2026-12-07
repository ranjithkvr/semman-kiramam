import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../theme';

const ITEMS = [
  'Sunflower Oil',
  'Groundnut Oil',
  'Gingelly Oil',
  'Coconut Oil',
  'Cashew Jumbo Halves',
  'Cashew W180',
  'Cashew W240',
  'Cashew W320',
  'Natural Wholes',
  'First-Press Batches',
];

function Group({ onWidth }: { onWidth?: (width: number) => void }) {
  return (
    <View
      style={styles.group}
      onLayout={
        onWidth
          ? (event) => onWidth(event.nativeEvent.layout.width)
          : undefined
      }
    >
      {ITEMS.map((item, index) => (
        <Text
          key={`${item}-${index}`}
          style={[styles.item, index % 2 === 1 && styles.itemMuted]}
        >
          {item}
        </Text>
      ))}
    </View>
  );
}

export function Marquee() {
  const translateX = useRef(new Animated.Value(0)).current;
  const [groupWidth, setGroupWidth] = useState(0);

  useEffect(() => {
    if (!groupWidth) return;
    translateX.setValue(0);
    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: -groupWidth,
        duration: Math.max(14000, groupWidth * 26),
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      })
    );
    animation.start();
    return () => animation.stop();
  }, [groupWidth, translateX]);

  return (
    <View style={styles.wrap} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Animated.View style={[styles.track, { transform: [{ translateX }] }]}>
        <Group onWidth={setGroupWidth} />
        <Group />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.red,
    paddingVertical: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  track: {
    flexDirection: 'row',
  },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
    paddingRight: 32,
  },
  item: {
    fontFamily: fonts.display,
    fontSize: 24,
    letterSpacing: -0.4,
    color: colors.white,
  },
  itemMuted: {
    color: 'rgba(255,255,255,0.5)',
  },
});
