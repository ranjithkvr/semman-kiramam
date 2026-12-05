import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { IMAGES } from '../data/images';
import { colors, fonts } from '../theme';

interface AppHeaderProps {
  leftLabel?: string;
  onLeftPress?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
  rightBadge?: number;
}

export function AppHeader({
  leftLabel = 'CONTACT',
  onLeftPress,
  rightLabel = 'ORDER',
  onRightPress,
  rightBadge,
}: AppHeaderProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.inner}>
        <View style={styles.side}>
          {onLeftPress ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={leftLabel}
              hitSlop={10}
              onPress={onLeftPress}
            >
              <Text style={styles.link}>{leftLabel}</Text>
            </Pressable>
          ) : null}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Semman Kiramam home"
          onPress={() => router.navigate('/')}
          style={({ pressed }) => pressed && styles.logoPressed}
        >
          <Image source={IMAGES.logo} style={styles.logo} resizeMode="contain" />
        </Pressable>

        <View style={[styles.side, styles.sideRight]}>
          {onRightPress ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={rightLabel}
              hitSlop={8}
              onPress={onRightPress}
              style={({ pressed }) => [styles.orderPill, pressed && styles.orderPressed]}
            >
              <Text style={styles.orderText}>
                {rightLabel}
                {rightBadge ? ` ${rightBadge}` : ''}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.cream,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 760,
    width: '100%',
    alignSelf: 'center',
  },
  side: {
    flex: 1,
    alignItems: 'flex-start',
  },
  sideRight: {
    alignItems: 'flex-end',
  },
  link: {
    fontFamily: fonts.condensedBold,
    fontSize: 13,
    letterSpacing: 1.3,
    color: colors.olive,
  },
  logo: {
    width: 136,
    height: 76,
  },
  logoPressed: {
    opacity: 0.85,
  },
  orderPill: {
    backgroundColor: colors.red,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  orderPressed: {
    backgroundColor: colors.redDeep,
  },
  orderText: {
    fontFamily: fonts.condensedBold,
    fontSize: 13,
    letterSpacing: 1.3,
    color: colors.white,
  },
});
