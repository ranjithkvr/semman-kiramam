import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '../types';
import { IMAGES, isImageKey } from '../data/images';
import { useCart } from '../context/CartContext';
import { colors, fonts } from '../theme';
import { formatRupees, savingsAmount, savingsPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const cart = useCart();
  const [added, setAdded] = useState(false);
  const featuredVariant = product.variants[0];
  const imageSource = isImageKey(product.imageKey)
    ? IMAGES[product.imageKey]
    : undefined;
  const discount = featuredVariant
    ? savingsPercent(featuredVariant.price, featuredVariant.mrp)
    : 0;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  const addFeaturedVariant = () => {
    if (!featuredVariant || !product.orderable) {
      onPress(product);
      return;
    }

    cart.addItem(product.id, product.name, featuredVariant, 1);
    setAdded(true);
  };

  return (
    <View style={styles.card}>
      <View style={styles.artwork}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View ${product.name}`}
          onPress={() => onPress(product)}
          style={styles.photoTap}
        >
          {imageSource ? (
            <Image source={imageSource} style={styles.photo} resizeMode="contain" />
          ) : (
            <View style={[styles.photo, styles.photoFallback]} />
          )}
        </Pressable>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {discount > 0
              ? `${discount}% OFF`
              : product.orderable
                ? 'NEW LAUNCH'
                : 'COMING SOON'}
          </Text>
          {featuredVariant && discount > 0 ? (
            <Text style={styles.badgeSaving}>
              Save {formatRupees(savingsAmount(featuredVariant.price, featuredVariant.mrp))}
            </Text>
          ) : null}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            product.orderable && featuredVariant
              ? `Add ${featuredVariant.name} of ${product.name} to cart`
              : `View ${product.name} details`
          }
          onPress={addFeaturedVariant}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        >
          <Text style={styles.addButtonText}>
            {added ? 'Added' : product.orderable ? 'Add' : 'Details'}
          </Text>
          <MaterialIcons
            name={
              added
                ? 'check'
                : product.orderable
                  ? 'shopping-cart'
                  : 'arrow-forward'
            }
            size={18}
            color={colors.white}
          />
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${product.name} details`}
        onPress={() => onPress(product)}
        style={styles.details}
      >
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
          {featuredVariant ? ` - ${featuredVariant.name}` : ''}
        </Text>
        <View style={styles.ratingRow}>
          <MaterialIcons name="star-outline" size={16} color="#B98720" />
          <Text style={styles.ratingText}>No reviews yet</Text>
        </View>

        {featuredVariant ? (
          <>
            <Text style={styles.mrp}>
              MRP{' '}
              <Text style={styles.mrpAmount}>
                {formatRupees(featuredVariant.mrp)}
              </Text>
            </Text>
            <View style={styles.pricePanel}>
              <View style={styles.pricePanelTop}>
                <View>
                  <Text style={styles.priceLabel}>YOUR PRICE</Text>
                  <Text style={styles.price}>
                    {formatRupees(featuredVariant.price)}
                  </Text>
                </View>
                {discount > 0 ? (
                  <Text style={styles.priceBadge}>INCL. TAX</Text>
                ) : null}
              </View>
              <View style={styles.priceFooter}>
                <MaterialIcons name="lock-outline" size={14} color={colors.green} />
                <Text style={styles.priceFootnote}>
                  UPI / WhatsApp payment at checkout
                </Text>
              </View>
            </View>
          </>
        ) : (
          <Text style={styles.unavailablePrice}>Contact us for pricing</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#D8D8D3',
    backgroundColor: colors.white,
  },
  artwork: {
    width: '100%',
    aspectRatio: 0.92,
    position: 'relative',
    backgroundColor: colors.white,
  },
  photoTap: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoFallback: {
    borderRadius: 15,
    backgroundColor: '#F6F2EA',
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    minWidth: 72,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: '#174F40',
  },
  badgeText: {
    fontFamily: fonts.displayBold,
    fontSize: 11,
    color: colors.white,
  },
  badgeSaving: {
    fontFamily: fonts.condensedSemi,
    fontSize: 11,
    color: '#E8E3D0',
  },
  addButton: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    minWidth: 108,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: colors.red,
  },
  addButtonPressed: {
    opacity: 0.86,
    transform: [{ translateY: 1 }],
  },
  addButtonText: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    letterSpacing: 1.2,
    color: colors.white,
    textTransform: 'uppercase',
  },
  details: {
    paddingHorizontal: 12,
    paddingTop: 1,
    paddingBottom: 11,
  },
  name: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    lineHeight: 20,
    color: '#292822',
    minHeight: 40,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 3,
    marginBottom: 8,
  },
  ratingText: {
    fontFamily: fonts.condensed,
    fontSize: 12.5,
    color: colors.muted,
  },
  mrp: {
    marginBottom: 7,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    color: '#6A6258',
  },
  mrpAmount: {
    textDecorationLine: 'line-through',
    color: '#817B72',
  },
  pricePanel: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D7BA69',
    borderRadius: 11,
    backgroundColor: '#FFFDF7',
  },
  pricePanelTop: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  priceLabel: {
    fontFamily: fonts.condensedBold,
    fontSize: 9.5,
    letterSpacing: 1.5,
    color: '#8C6B24',
  },
  price: {
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 27,
    color: '#174F40',
  },
  priceBadge: {
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#EBCB60',
    fontFamily: fonts.displayBold,
    fontSize: 10.5,
    color: '#41340E',
  },
  priceFooter: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: '#E7D7A7',
  },
  priceFootnote: {
    flexShrink: 1,
    fontFamily: fonts.condensed,
    fontSize: 11.5,
    color: colors.olive,
  },
  unavailablePrice: {
    paddingVertical: 13,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    color: colors.muted,
  },
});
