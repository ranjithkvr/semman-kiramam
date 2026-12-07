import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { IMAGES } from '../data/images';
import { colors, fonts } from '../theme';

interface AppHeaderProps {
  leftLabel?: string;
  leftIcon?: React.ComponentProps<typeof MaterialIcons>['name'];
  onLeftPress?: () => void;
  rightLabel?: string;
  rightIcon?: React.ComponentProps<typeof MaterialIcons>['name'];
  onRightPress?: () => void;
  rightBadge?: number;
  homeNavigation?: boolean;
  onHomePress?: () => void;
  onAboutPress?: () => void;
  onProductsPress?: () => void;
}

export function AppHeader({
  leftLabel = 'CONTACT',
  leftIcon,
  onLeftPress,
  rightLabel = 'ORDER',
  rightIcon,
  onRightPress,
  rightBadge,
  homeNavigation = false,
  onHomePress,
  onAboutPress,
  onProductsPress,
}: AppHeaderProps) {
  const logo = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Semman Kiramam home"
      onPress={() => router.navigate('/')}
      style={({ pressed }) => pressed && styles.logoPressed}
    >
      <Image source={IMAGES.logo} style={styles.logo} resizeMode="contain" />
    </Pressable>
  );

  const homeLink = (label: string, onPress?: () => void) => (
    <Pressable
      key={label}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      style={label === 'ORDER' ? styles.homeOrderPill : undefined}
    >
      <Text style={[styles.link, label === 'ORDER' && styles.homeOrderText]}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.wrap}>
      {homeNavigation ? (
        <>
          <View style={styles.logoRow}>{logo}</View>
          <View style={styles.homeNavRow}>
            {homeLink('HOME', onHomePress)}
            {homeLink('ABOUT', onAboutPress)}
          </View>
          <View style={styles.homeNavRow}>
            {homeLink('PRODUCTS', onProductsPress)}
            {homeLink('CONTACT', onLeftPress)}
            {homeLink('ORDER', onRightPress)}
          </View>
        </>
      ) : (
        <View style={styles.inner}>
          <View style={styles.side}>
            {onLeftPress ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={leftLabel}
                hitSlop={10}
                onPress={onLeftPress}
                style={({ pressed }) => [styles.actionPill, pressed && styles.orderPressed]}
              >
                <View style={styles.actionPillContent}>
                  {leftIcon ? (
                    <MaterialIcons name={leftIcon} size={17} color={colors.white} />
                  ) : null}
                  <Text style={styles.orderText}>{leftLabel}</Text>
                </View>
              </Pressable>
            ) : null}
          </View>

          {logo}

          <View style={[styles.side, styles.sideRight]}>
            {onRightPress ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={rightLabel}
                hitSlop={8}
                onPress={onRightPress}
                style={({ pressed }) => [styles.actionPill, pressed && styles.orderPressed]}
              >
                <View style={styles.actionPillContent}>
                  {rightIcon ? (
                    <MaterialIcons name={rightIcon} size={17} color={colors.white} />
                  ) : null}
                  <Text style={styles.orderText}>
                    {rightLabel}
                    {rightBadge ? ` ${rightBadge}` : ''}
                  </Text>
                </View>
              </Pressable>
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.cream,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
  },
  logoRow: {
    alignItems: 'center',
    marginBottom: 4,
  },
  homeNavRow: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  homeOrderPill: {
    backgroundColor: colors.red,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  homeOrderText: {
    color: colors.white,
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
    width: 168,
    height: 76,
  },
  logoPressed: {
    opacity: 0.85,
  },
  actionPill: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderRadius: 999,
    backgroundColor: colors.red,
  },
  actionPillContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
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
