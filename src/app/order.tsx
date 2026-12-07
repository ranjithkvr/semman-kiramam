import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '../components/AppHeader';
import { CheckoutModal } from '../components/CheckoutModal';
import { ProductArtwork } from '../components/ProductArtwork';
import { Toast } from '../components/Toast';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { colors, fonts, shadow } from '../theme';
import type { Product, ProductCategory } from '../types';
import { formatRupees } from '../utils/format';

type CatalogFilter = ProductCategory | 'all';

const FILTERS: { key: CatalogFilter; label: string }[] = [
  { key: 'all', label: 'All products' },
  { key: 'oil', label: 'Oils' },
  { key: 'cashew', label: 'Cashews' },
  { key: 'bulk', label: 'Bulk' },
];

export default function OrderScreen() {
  const { width } = useWindowDimensions();
  const cart = useCart();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('all');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const columns = width >= 980 ? 4 : width >= 640 ? 3 : 2;
  const contentWidth = Math.min(width, 960) - 32;
  const cardWidth = (contentWidth - (columns - 1) * 14) / columns;
  const normalizedQuery = query.trim().toLowerCase();

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter((product) => {
        const categoryMatches =
          activeFilter === 'all' || product.category === activeFilter;
        const searchMatches =
          !normalizedQuery ||
          `${product.name} ${product.upper} ${product.sizes} ${product.category}`
            .toLowerCase()
            .includes(normalizedQuery);
        return categoryMatches && searchMatches;
      }),
    [activeFilter, normalizedQuery]
  );

  const openProduct = useCallback((product: Product) => {
    router.push({ pathname: '/product', params: { product: product.id } });
  }, []);

  const goHome = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, []);

  const openCart = useCallback(() => {
    if (cart.items.length === 0) {
      setToast('Your cart is empty.');
      return;
    }
    setCheckoutOpen(true);
  }, [cart.items.length]);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scrollContent,
            cart.totalQuantity > 0 && styles.scrollWithCart,
          ]}
        >
          <AppHeader
            leftLabel="← HOME"
            onLeftPress={goHome}
            rightLabel="CART"
            rightBadge={cart.totalQuantity}
            onRightPress={openCart}
          />

          <View style={styles.content}>
            <Text style={styles.eyebrow}>FRESH FROM OUR MILL</Text>
            <Text style={styles.title}>Find your favourites.</Text>
            <Text style={styles.subtitle}>
              Explore our cold-pressed oils and Panruti cashews.
            </Text>

            <View style={styles.searchBox}>
              <View style={styles.searchIcon} />
              <View style={styles.searchHandle} />
              <TextInput
                accessibilityLabel="Search products"
                placeholder="Search products"
                placeholderTextColor={colors.muted}
                value={query}
                onChangeText={setQuery}
                returnKeyType="search"
                style={styles.searchInput}
              />
              {query.length > 0 ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  hitSlop={8}
                  onPress={() => setQuery('')}
                  style={styles.clearSearch}
                >
                  <Text style={styles.clearSearchText}>×</Text>
                </Pressable>
              ) : null}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filters}
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter.key;
                return (
                  <Pressable
                    key={filter.key}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setActiveFilter(filter.key)}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                  >
                    <Text style={[styles.filterText, active && styles.filterTextActive]}>
                      {filter.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.resultsHeading}>
              <Text style={styles.sectionTitle}>Our products</Text>
              <Text style={styles.resultCount}>{filteredProducts.length} items</Text>
            </View>

            {filteredProducts.length > 0 ? (
              <View style={styles.grid}>
                {filteredProducts.map((product) => (
                  <Pressable
                    key={product.id}
                    accessibilityRole="button"
                    accessibilityLabel={`View ${product.name}`}
                    onPress={() => openProduct(product)}
                    style={({ pressed }) => [
                      styles.card,
                      { width: cardWidth },
                      pressed && styles.cardPressed,
                    ]}
                  >
                    <View style={styles.artwork}>
                      <View
                        style={[
                          styles.availability,
                          product.orderable
                            ? styles.available
                            : styles.comingSoon,
                        ]}
                      >
                        <Text
                          style={[
                            styles.availabilityText,
                            !product.orderable && styles.comingSoonText,
                          ]}
                        >
                          {product.orderable ? 'AVAILABLE' : 'COMING SOON'}
                        </Text>
                      </View>
                      <ProductArtwork product={product} size={106} />
                    </View>
                    <View style={styles.cardDetails}>
                      <Text style={styles.productName} numberOfLines={2}>
                        {product.name}
                      </Text>
                      <Text style={styles.productSize} numberOfLines={1}>
                        {product.sizes}
                      </Text>
                      <View style={styles.productFooter}>
                        <Text style={styles.productPrice}>
                          {product.variants[0]
                            ? `From ${formatRupees(product.variants[0].price)}`
                            : 'Ask for details'}
                        </Text>
                        <View style={styles.arrowButton}>
                          <Text style={styles.arrowText}>›</Text>
                        </View>
                      </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No products found</Text>
                <Text style={styles.emptyCopy}>
                  Try another search or choose a different category.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setQuery('');
                    setActiveFilter('all');
                  }}
                  style={styles.resetButton}
                >
                  <Text style={styles.resetText}>Show all products</Text>
                </Pressable>
              </View>
            )}
          </View>
        </ScrollView>

        {cart.totalQuantity > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View cart, ${cart.totalQuantity} items, ${formatRupees(cart.subtotal)}`}
            onPress={openCart}
            style={styles.cartBar}
          >
            <View style={styles.cartCountBubble}>
              <Text style={styles.cartCountText}>{cart.totalQuantity}</Text>
            </View>
            <Text style={styles.cartBarLabel}>
              View your cart
            </Text>
            <Text style={styles.cartBarTotal}>{formatRupees(cart.subtotal)}</Text>
            <Text style={styles.cartBarArrow}>›</Text>
          </Pressable>
        ) : null}
      </SafeAreaView>

      <CheckoutModal
        visible={checkoutOpen}
        items={cart.items.map((item) => ({ ...item }))}
        onClose={() => setCheckoutOpen(false)}
        onOrderSent={(message) => setToast(message)}
      />
      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  safe: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  scrollWithCart: {
    paddingBottom: 108,
  },
  content: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  eyebrow: {
    fontFamily: fonts.condensedBold,
    fontSize: 13,
    letterSpacing: 1.8,
    color: colors.redDeep,
  },
  title: {
    marginTop: 5,
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 36,
    color: colors.espresso,
  },
  subtitle: {
    marginTop: 5,
    fontFamily: fonts.condensed,
    fontSize: 17,
    color: colors.muted,
  },
  searchBox: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  searchIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.8,
    borderColor: colors.muted,
  },
  searchHandle: {
    position: 'absolute',
    left: 28,
    top: 31,
    width: 7,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.muted,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 12,
    paddingLeft: 12,
    fontFamily: fonts.condensed,
    fontSize: 16,
    color: colors.espresso,
  },
  clearSearch: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.beige,
  },
  clearSearchText: {
    marginTop: -2,
    fontSize: 22,
    lineHeight: 24,
    color: colors.olive,
  },
  filters: {
    gap: 9,
    paddingVertical: 16,
  },
  filterChip: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  filterChipActive: {
    borderColor: colors.olive,
    backgroundColor: colors.olive,
  },
  filterText: {
    fontFamily: fonts.condensedSemi,
    fontSize: 15,
    color: colors.olive,
  },
  filterTextActive: {
    color: colors.white,
  },
  resultsHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 20,
    color: colors.espresso,
  },
  resultCount: {
    fontFamily: fonts.condensed,
    fontSize: 15,
    color: colors.muted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    columnGap: 14,
    rowGap: 14,
  },
  card: {
    overflow: 'hidden',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    ...shadow.soft,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
  artwork: {
    height: 148,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#29251F',
  },
  availability: {
    position: 'absolute',
    top: 9,
    left: 9,
    zIndex: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  available: {
    backgroundColor: colors.green,
  },
  comingSoon: {
    backgroundColor: '#F3E8D4',
  },
  availabilityText: {
    fontFamily: fonts.condensedBold,
    fontSize: 10,
    letterSpacing: 0.7,
    color: colors.white,
  },
  comingSoonText: {
    color: colors.espresso,
  },
  cardDetails: {
    paddingHorizontal: 11,
    paddingTop: 11,
    paddingBottom: 12,
  },
  productName: {
    minHeight: 40,
    fontFamily: fonts.displayBold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.espresso,
  },
  productSize: {
    marginTop: 2,
    fontFamily: fonts.condensed,
    fontSize: 13,
    color: colors.muted,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  productPrice: {
    flexShrink: 1,
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: colors.olive,
  },
  arrowButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.red,
  },
  arrowText: {
    marginTop: -3,
    fontSize: 23,
    lineHeight: 27,
    color: colors.white,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
    borderRadius: 18,
    backgroundColor: colors.white,
  },
  emptyTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    color: colors.espresso,
  },
  emptyCopy: {
    marginTop: 7,
    fontFamily: fonts.condensed,
    fontSize: 16,
    textAlign: 'center',
    color: colors.muted,
  },
  resetButton: {
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.olive,
  },
  resetText: {
    fontFamily: fonts.condensedBold,
    color: colors.white,
  },
  cartBar: {
    position: 'absolute',
    right: 16,
    bottom: 10,
    left: 16,
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: colors.olive,
    ...shadow.card,
  },
  cartCountBubble: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  cartCountText: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: colors.olive,
  },
  cartBarLabel: {
    flex: 1,
    marginLeft: 10,
    fontFamily: fonts.condensedBold,
    fontSize: 16,
    color: colors.white,
  },
  cartBarTotal: {
    marginRight: 7,
    fontFamily: fonts.displayBold,
    fontSize: 16,
    color: colors.white,
  },
  cartBarArrow: {
    marginTop: -3,
    fontSize: 25,
    lineHeight: 28,
    color: colors.white,
  },
});
