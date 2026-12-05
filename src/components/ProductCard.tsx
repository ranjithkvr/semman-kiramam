import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '../types';
import { colors, fonts } from '../theme';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${product.name}`}
      onPress={() => onPress(product)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.artwork}>
        <ProductArtwork product={product} size={96} />
      </View>
      <Text style={styles.upper} numberOfLines={2}>
        {product.upper}
      </Text>
      <Text style={styles.sizes}>{product.sizes}</Text>
      {product.type === 'jar' ? (
        <View style={styles.addBadge}>
          <Text style={styles.addText}>ADD</Text>
        </View>
      ) : (
        <View style={styles.addBadgeSpacer} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 232,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(250, 246, 241, 0.5)',
  },
  pressed: {
    backgroundColor: colors.cream,
    opacity: 0.92,
  },
  artwork: {
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
  },
  upper: {
    fontFamily: fonts.condensedBold,
    fontSize: 13.5,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: colors.olive,
    minHeight: 34,
  },
  sizes: {
    marginTop: 2,
    fontFamily: fonts.condensedSemi,
    fontSize: 12,
    letterSpacing: 0.5,
    color: colors.muted,
    textAlign: 'center',
  },
  addBadge: {
    marginTop: 8,
    backgroundColor: colors.green,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  addBadgeSpacer: {
    height: 26,
  },
  addText: {
    fontFamily: fonts.condensedBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.white,
  },
});
