import { MaterialIcons } from '@expo/vector-icons';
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
import { CartModal } from '../components/CartModal';
import { CheckoutModal } from '../components/CheckoutModal';
import { PillButton } from '../components/PillButton';
import { ProductCard } from '../components/ProductCard';
import { Toast } from '../components/Toast';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { colors, fonts, shadow } from '../theme';
import type { Product, ProductCategory } from '../types';
import { formatRupees } from '../utils/format';

type CatalogFilter = ProductCategory | 'all';
const MAX_CONTENT_WIDTH = 760;

const FILTERS: { key: CatalogFilter; label: string }[] = [
  { key: 'all', label: 'All products' },
  { key: 'oil', label: 'Oils' },
  { key: 'cashew', label: 'Cashews' },
];

export default function OrderScreen() {
  const { width } = useWindowDimensions();
  const cart = useCart();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const columns = width <= 520 ? 1 : 2;
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - 32;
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
    setCartOpen(true);
  }, []);

  const proceedToCheckout = useCallback(() => {
    if (cart.items.length === 0) {
      setToast('Your cart is empty.');
      return;
    }
    setCartOpen(false);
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
            leftLabel="HOME"
            leftIcon="arrow-back"
            onLeftPress={goHome}
            rightLabel="CART"
            rightIcon="shopping-cart"
            rightBadge={cart.totalQuantity}
            onRightPress={openCart}
          />

          <View style={styles.content}>
            <Text style={styles.eyebrow}>FRESH FROM OUR MILL</Text>
            <Text style={styles.title}>Find your favourites.</Text>
            <Text style={styles.subtitle}>
              Explore our groundnut oil, coconut oil, and select cashew packs.
            </Text>

            <View style={styles.searchBox}>
              <MaterialIcons name="search" size={20} color={colors.muted} />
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
                  <MaterialIcons name="close" size={18} color={colors.olive} />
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
                    style={({ pressed }) => [
                      styles.filterChip,
                      active && styles.filterChipActive,
                      pressed &&
                        (active
                          ? styles.filterChipActivePressed
                          : styles.filterChipPressed),
                    ]}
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
                  <View
                    key={product.id}
                    style={[styles.cardCell, { width: cardWidth }]}
                  >
                    <ProductCard product={product} onPress={openProduct} />
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No products found</Text>
                <Text style={styles.emptyCopy}>
                  Try another search or choose a different category.
                </Text>
                <PillButton
                  label="Show all products"
                  onPress={() => {
                    setQuery('');
                    setActiveFilter('all');
                  }}
                  small
                  style={styles.resetButton}
                />
              </View>
            )}
          </View>
        </ScrollView>

        {cart.totalQuantity > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View cart, ${cart.totalQuantity} items, ${formatRupees(cart.subtotal)}`}
            onPress={openCart}
            style={({ pressed }) => [styles.cartBar, pressed && styles.cartBarPressed]}
          >
            <View style={styles.cartCountBubble}>
              <Text style={styles.cartCountText}>{cart.totalQuantity}</Text>
            </View>
            <Text style={styles.cartBarLabel}>
              View your cart
            </Text>
            <Text style={styles.cartBarTotal}>{formatRupees(cart.subtotal)}</Text>
            <MaterialIcons name="chevron-right" size={23} color={colors.white} />
          </Pressable>
        ) : null}
      </SafeAreaView>

      <CartModal
        visible={cartOpen}
        items={cart.items}
        total={cart.subtotal}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeItem}
        onCheckout={proceedToCheckout}
      />
      <CheckoutModal
        visible={checkoutOpen}
        items={cart.items.map((item) => ({ ...item }))}
        onClose={() => setCheckoutOpen(false)}
        onOrderSent={(message) => {
          cart.clear();
          setToast(message);
        }}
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
    maxWidth: MAX_CONTENT_WIDTH,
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
    borderColor: colors.red,
    backgroundColor: colors.red,
  },
  filterChipPressed: {
    backgroundColor: colors.beige,
  },
  filterChipActivePressed: {
    borderColor: colors.redDeep,
    backgroundColor: colors.redDeep,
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
  cardCell: {
    flexGrow: 0,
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
  resetButton: { marginTop: 18 },
  cartBar: {
    position: 'absolute',
    right: 16,
    bottom: 10,
    left: 16,
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.red,
    ...shadow.card,
  },
  cartBarPressed: {
    backgroundColor: colors.redDeep,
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
});
