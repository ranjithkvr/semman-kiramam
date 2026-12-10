import { router, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '../components/AppHeader';
import { CartModal } from '../components/CartModal';
import { CheckoutModal } from '../components/CheckoutModal';
import { PillButton } from '../components/PillButton';
import { ProductArtwork } from '../components/ProductArtwork';
import { Toast } from '../components/Toast';
import { useCart } from '../context/CartContext';
import { BUSINESS } from '../data/business';
import { GROUNDNUT_GALLERY, IMAGES, isImageKey, type ImageKey } from '../data/images';
import { DEFAULT_PRODUCT_ID, findProduct } from '../data/products';
import { colors, fonts } from '../theme';
import type { CartItem, PackVariant } from '../types';
import { formatRupees, savingsAmount, savingsPercent } from '../utils/format';
import { openExternal, shareProduct, whatsAppUrl } from '../utils/links';

type TabKey = 'description' | 'faq' | 'reviews';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'description', label: 'Description' },
  { key: 'faq', label: 'FAQ' },
  { key: 'reviews', label: 'Reviews (0)' },
];

const SERVICE_BENEFITS = [
  { icon: 'inventory', title: 'Freshly packed', copy: 'Prepared in small batches' },
  { icon: 'support-agent', title: 'Customer support', copy: 'Order assistance on WhatsApp' },
  { icon: 'local-shipping', title: 'Careful packing', copy: 'Prepared for safe delivery' },
  { icon: 'verified', title: 'Quality checked', copy: 'Checked before dispatch' },
] as const;

const HIGHLIGHTS = [
  {
    image: IMAGES.woodPress,
    title: 'Cold-Pressed. Truly.',
    copy: 'Slow-pressed in small batches to retain natural aroma.',
  },
  {
    image: IMAGES.heroBottle,
    title: 'True Natural Aroma.',
    copy: 'Enjoy the authentic flavour of carefully selected ingredients.',
  },
  {
    image: IMAGES.harvestFarm,
    title: 'Freshly Prepared.',
    copy: 'Small batches, thoughtfully packed for your kitchen.',
  },
  {
    image: IMAGES.showcaseLineup,
    title: 'Quality Checked.',
    copy: 'Each batch is carefully checked before it is packed.',
  },
];

const PRODUCT_FAQS = [
  {
    q: 'How do I choose a pack size?',
    a: 'Select the pack size above, then enter your quantity before placing your order.',
  },
  {
    q: 'Which products can I order?',
    a: 'Our catalog features groundnut oil, coconut oil, and select cashew packs. Availability and pack details appear on each product.',
  },
  {
    q: 'How do I pay?',
    a: 'Complete payment using GPay or WhatsApp Pay, then confirm it in the order panel.',
  },
  {
    q: 'Where can I find storage instructions?',
    a: 'Please follow the storage and shelf-life details printed on the product label.',
  },
];

function Divider() {
  return <View style={styles.divider} />;
}

export default function OrderScreen() {
  const params = useLocalSearchParams<{ product?: string | string[] }>();
  const requested = Array.isArray(params.product) ? params.product[0] : params.product;
  const matched = findProduct(requested);
  const fallback = findProduct(DEFAULT_PRODUCT_ID);
  const product = matched ?? fallback;

  const cart = useCart();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product?.variants[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImageKey, setSelectedImageKey] = useState<ImageKey>(
    GROUNDNUT_GALLERY[0].key
  );
  const [activeTab, setActiveTab] = useState<TabKey>('description');
  const [openDetail, setOpenDetail] = useState<number | null>(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [cartStatus, setCartStatus] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [mainY, setMainY] = useState(0);
  const [reviewsY, setReviewsY] = useState(0);

  const unavailable = requested ? !matched || !matched.orderable : !product?.orderable;

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(product.variants[0]?.id);
    setQuantity(1);
    setSelectedImageKey(GROUNDNUT_GALLERY[0].key);
    setActiveTab('description');
    setOpenDetail(0);
    setCartStatus('');
  }, [product]);

  const selectedVariant = useMemo(
    () =>
      product?.variants.find((variant) => variant.id === selectedVariantId) ??
      product?.variants[0],
    [product, selectedVariantId]
  );

  const gallery = product?.id === 'groundnut-oil' ? GROUNDNUT_GALLERY : [];
  const selectedGalleryImage =
    gallery.find((image) => image.key === selectedImageKey) ?? gallery[0];

  const lineTotal = selectedVariant ? selectedVariant.price * quantity : 0;

  const goBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/order');
  }, []);

  const chooseVariant = useCallback(
    (variant: PackVariant) => {
      if (selectedVariant && selectedVariant.id !== variant.id) setQuantity(1);
      setSelectedVariantId(variant.id);
      if (isImageKey(variant.imageKey)) setSelectedImageKey(variant.imageKey);
    },
    [selectedVariant]
  );

  const addToCart = useCallback(() => {
    if (!selectedVariant || !product) return;
    cart.addItem(product.id, product.name, selectedVariant, quantity);
    setCartStatus(`${quantity} × ${selectedVariant.name} added to cart.`);
    setCartOpen(true);
  }, [cart, product, quantity, selectedVariant]);

  const buyNow = useCallback(() => {
    if (!selectedVariant || !product) return;
    setCheckoutItems([
      {
        key: `buy-now-${product.id}-${selectedVariant.id}`,
        productId: product.id,
        productName: product.name,
        variant: selectedVariant,
        quantity,
      },
    ]);
    setCheckoutOpen(true);
  }, [product, quantity, selectedVariant]);

  const openCart = useCallback(() => {
    setCartOpen(true);
  }, []);

  const proceedToCheckout = useCallback(() => {
    if (cart.items.length === 0) {
      setToast('Your cart is empty.');
      return;
    }
    setCheckoutItems(cart.items.map((item) => ({ ...item })));
    setCartOpen(false);
    setCheckoutOpen(true);
  }, [cart.items]);

  const share = useCallback(async () => {
    if (!product) return;
    const shared = await shareProduct(
      `${product.name} | Semman Kiramam`,
      `Explore ${product.name} from Semman Kiramam, made with carefully sourced Indian ingredients.`
    );
    setToast(shared ? 'Product shared.' : 'Unable to share this product right now.');
  }, [product]);

  const contactWhatsApp = useCallback(() => {
    const name = matched?.name ?? requested ?? 'your products';
    openExternal(
      whatsAppUrl(`Hello Semman Kiramam, I am interested in ${name}. Please share pack details.`),
      'WhatsApp is not available on this device.'
    );
  }, [matched, requested]);

  const goToReviews = useCallback(() => {
    setActiveTab('reviews');
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        y: Math.max(0, mainY + reviewsY - 20),
        animated: true,
      });
    });
  }, [mainY, reviewsY]);

  if (!product) return null;

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <AppHeader
            leftLabel="SHOP"
            leftIcon="arrow-back"
            onLeftPress={goBack}
            rightLabel="CART"
            rightIcon="shopping-cart"
            rightBadge={cart.totalQuantity}
            onRightPress={openCart}
          />

          {unavailable ? (
            <View style={styles.unavailable}>
              {matched ? (
                <ProductArtwork product={matched} size={150} />
              ) : null}
              <Text style={styles.unavailableTitle}>
                {matched
                  ? 'Ordering for this product is not available yet.'
                  : 'We could not find that product.'}
              </Text>
              <Text style={styles.unavailableCopy}>
                {matched
                  ? 'This product is not available for online ordering yet. Contact us on WhatsApp for assistance.'
                  : `“${requested}” is not in our launch line. Contact us on WhatsApp and we will help you find the right pack.`}
              </Text>
              <PillButton label="Contact us on WhatsApp" onPress={contactWhatsApp} />
              <PillButton
                label="Browse other products"
                onPress={() => router.replace('/order')}
              />
            </View>
          ) : (
            <View
              style={styles.main}
              onLayout={(event) => setMainY(event.nativeEvent.layout.y)}
            >
              {gallery.length > 0 && selectedGalleryImage ? (
                <View style={styles.gallery}>
                  <View style={styles.selectedImageWrap}>
                    <Image
                      source={IMAGES[selectedGalleryImage.key]}
                      style={styles.selectedImage}
                      resizeMode="contain"
                      accessibilityLabel={selectedGalleryImage.label}
                    />
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.thumbnails}
                  >
                    {gallery.map((image) => {
                      const active = image.key === selectedGalleryImage.key;
                      return (
                        <Pressable
                          key={image.key}
                          onPress={() => setSelectedImageKey(image.key)}
                          accessibilityRole="button"
                          accessibilityLabel={image.label}
                          accessibilityState={{ selected: active }}
                          style={[styles.thumbnail, active && styles.thumbnailActive]}
                        >
                          <Image
                            source={IMAGES[image.key]}
                            style={styles.thumbnailImage}
                            resizeMode="cover"
                          />
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                  {selectedGalleryImage.key === 'qualityGraphic' ? (
                    <Text style={styles.galleryDisclaimer}>
                      The quality graphic is illustrative only, not a certificate for this
                      product.
                    </Text>
                  ) : null}
                </View>
              ) : (
                <View style={styles.artworkCard}>
                  {isImageKey(product.imageKey) ? (
                    <Image
                      source={IMAGES[product.imageKey]}
                      style={styles.productHeroPhoto}
                      resizeMode="cover"
                      accessibilityLabel={product.name}
                    />
                  ) : (
                    <ProductArtwork product={product} size={190} />
                  )}
                </View>
              )}

              <View style={styles.headingRow}>
                <Text style={styles.eyebrow}>SEMMAN KIRAMAM · RETAIL &amp; WHOLESALE</Text>
                <Pressable
                  onPress={share}
                  accessibilityRole="button"
                  accessibilityLabel="Share product"
                  style={styles.shareButton}
                >
                  <MaterialIcons name="share" size={20} color={colors.espresso} />
                </Pressable>
              </View>

              <Text style={styles.productTitle}>{product.name}</Text>
              <Pressable onPress={goToReviews} accessibilityRole="link">
                <Text style={styles.rating}>
                  <Text style={styles.stars}>☆ ☆ ☆ ☆ ☆</Text> No reviews yet · Be the first
                  to review
                </Text>
              </Pressable>

              {selectedVariant ? (
                <>
                  <View style={styles.pricePanel}>
                    <View style={styles.pricePanelTop}>
                      <View>
                        <Text style={styles.priceCaption}>YOUR PRICE</Text>
                        <Text style={styles.price}>
                          {formatRupees(selectedVariant.price)}
                        </Text>
                      </View>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>
                          {savingsPercent(selectedVariant.price, selectedVariant.mrp)}% OFF
                        </Text>
                        <Text style={styles.discountAmount}>
                          Save{' '}
                          {formatRupees(
                            savingsAmount(
                              selectedVariant.price,
                              selectedVariant.mrp
                            )
                          )}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.priceMetaRow}>
                      <Text style={styles.unitRate}>{selectedVariant.unitRate}</Text>
                      <Text style={styles.mrp}>
                        MRP {formatRupees(selectedVariant.mrp)}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.taxNote}>MRP (inclusive of all taxes)</Text>
                  <Text style={styles.availability}>
                    Freshly prepared in small batches. Choose your pack below.
                  </Text>

                  <Text style={styles.fieldLabel}>SELECT VARIANT</Text>
                  <View style={styles.variantGrid}>
                    {product.variants.map((variant) => {
                      const active = selectedVariant.id === variant.id;
                      const off = savingsPercent(variant.price, variant.mrp);
                      return (
                        <Pressable
                          key={variant.id}
                          onPress={() => chooseVariant(variant)}
                          accessibilityRole="button"
                          accessibilityState={{ selected: active }}
                          style={[styles.variant, active && styles.variantActive]}
                        >
                          <Text style={styles.variantName}>{variant.name}</Text>
                          <Text style={styles.variantPrice}>{formatRupees(variant.price)}</Text>
                          <Text style={styles.variantMeta}>{variant.unitRate}</Text>
                          <Text style={styles.variantMeta}>
                            MRP <Text style={styles.strike}>{formatRupees(variant.mrp)}</Text>
                          </Text>
                          <Text style={styles.variantOff}>{off}% OFF</Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  <View style={styles.quantityRow}>
                    <Text style={styles.fieldLabel}>QUANTITY</Text>
                    <View style={styles.quantity}>
                      <Pressable
                        onPress={() => setQuantity((value) => Math.max(1, value - 1))}
                        accessibilityLabel="Decrease quantity"
                        hitSlop={6}
                      >
                        <Text style={styles.quantitySymbol}>−</Text>
                      </Pressable>
                      <Text style={styles.quantityValue}>{quantity}</Text>
                      <Pressable
                        onPress={() => setQuantity((value) => Math.min(99, value + 1))}
                        accessibilityLabel="Increase quantity"
                        hitSlop={6}
                      >
                        <Text style={styles.quantitySymbol}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                  <View style={styles.purchaseActions}>
                    <Pressable onPress={addToCart} style={styles.addButton}>
                      <Text style={styles.addButtonText}>ADD TO CART</Text>
                    </Pressable>
                    <Pressable onPress={buyNow} style={styles.buyButton}>
                      <Text style={styles.buyButtonText}>BUY NOW</Text>
                    </Pressable>
                  </View>

                  <Text style={styles.lineTotal}>
                    Selected total: <Text style={styles.lineTotalAmount}>{formatRupees(lineTotal)}</Text>
                  </Text>
                  {cartStatus ? <Text style={styles.cartStatus}>{cartStatus}</Text> : null}

                  <Pressable
                    onPress={openCart}
                    accessibilityRole="button"
                    accessibilityLabel={`Open cart, ${cart.totalQuantity} items, ${formatRupees(cart.subtotal)}`}
                    style={styles.cartButton}
                  >
                    <Text style={styles.cartButtonText}>CART</Text>
                    <View style={styles.cartCount}>
                      <Text style={styles.cartCountText}>{cart.totalQuantity}</Text>
                    </View>
                    <Text style={styles.cartSubtotal}>{formatRupees(cart.subtotal)}</Text>
                  </Pressable>

                  <Text style={styles.paymentNote}>SECURE PAYMENT WITH GPAY OR WHATSAPP PAY</Text>

                  <View style={styles.shortDescription}>
                    <Text style={styles.shortDescriptionTitle}>PRODUCT DESCRIPTION</Text>
                    <Text style={styles.shortDescriptionCopy}>{product.description}</Text>
                    <Text style={styles.shortDescriptionCopy}>
                      Available pack options are shown above. Store in a cool, dry place and
                      follow the instructions on the pack.
                    </Text>
                  </View>
                </>
              ) : null}

              <View style={styles.serviceBenefits}>
                {SERVICE_BENEFITS.map((benefit) => (
                  <View key={benefit.title} style={styles.serviceBenefit}>
                    <View style={styles.serviceIcon}>
                    <MaterialIcons
                      name={benefit.icon}
                      size={21}
                      color="#276653"
                    />
                    </View>
                    <Text style={styles.serviceTitle}>{benefit.title}</Text>
                    <Text style={styles.serviceCopy}>{benefit.copy}</Text>
                  </View>
                ))}
              </View>

              {product.category === 'oil' ? (
                <View style={styles.highlights}>
                  {HIGHLIGHTS.map((highlight) => (
                    <View key={highlight.title} style={styles.highlightCard}>
                      <Image source={highlight.image} style={styles.highlightImage} />
                      <View style={styles.highlightCaption}>
                        <Text style={styles.highlightTitle}>{highlight.title}</Text>
                        <Text style={styles.highlightCopy}>{highlight.copy}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}

              <View
                style={styles.information}
                onLayout={(event) => setReviewsY(event.nativeEvent.layout.y)}
              >
                <View style={styles.usesBlock}>
                  <Text style={styles.infoHeading}>Uses</Text>
                  <Text style={styles.infoCopy}>{product.uses}</Text>
                </View>

                <View style={styles.tabs}>
                  {TABS.map((tab) => {
                    const active = activeTab === tab.key;
                    return (
                      <Pressable
                        key={tab.key}
                        onPress={() => setActiveTab(tab.key)}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                        style={[styles.tab, active && styles.tabActive]}
                      >
                        <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                          {tab.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {activeTab === 'description' ? (
                  <View style={styles.tabPanel}>
                    <View style={styles.benefits}>
                      <View style={styles.benefit}>
                        <Text style={styles.benefitMark}>✦</Text>
                        <View style={styles.benefitBody}>
                          <Text style={styles.benefitTitle}>Carefully sourced</Text>
                          <Text style={styles.infoCopy}>
                            Selected ingredients prepared with care and packed fresh.
                          </Text>
                        </View>
                      </View>
                      <View style={styles.benefit}>
                        <Text style={styles.benefitMark}>✦</Text>
                        <View style={styles.benefitBody}>
                          <Text style={styles.benefitTitle}>Traditional process</Text>
                          <Text style={styles.infoCopy}>
                            Made using a slow, traditional wood-press process.
                          </Text>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.shelfLifeTitle}>Shelf life</Text>
                    <Text style={[styles.infoCopy, styles.shelfLifeCopy]}>
                      {product.shelfLife}
                    </Text>
                  </View>
                ) : null}

                {activeTab === 'faq' ? (
                  <View style={styles.tabPanel}>
                    {PRODUCT_FAQS.map((item, index) => {
                      const open = openDetail === index;
                      return (
                        <View key={item.q} style={styles.detail}>
                          <Pressable
                            onPress={() => setOpenDetail(open ? null : index)}
                            accessibilityRole="button"
                            accessibilityState={{ expanded: open }}
                            style={[styles.detailHead, open && styles.detailHeadOpen]}
                          >
                            <Text style={[styles.detailQuestion, open && styles.detailQuestionOpen]}>
                              {item.q}
                            </Text>
                            <Text style={[styles.detailMarker, open && styles.detailQuestionOpen]}>
                              {open ? '−' : '+'}
                            </Text>
                          </Pressable>
                          {open ? <Text style={styles.detailAnswer}>{item.a}</Text> : null}
                        </View>
                      );
                    })}
                  </View>
                ) : null}

                {activeTab === 'reviews' ? (
                  <View style={styles.tabPanel}>
                    <Text style={styles.infoCopy}>
                      No reviews yet. Be the first to share your experience.
                    </Text>
                  </View>
                ) : null}
              </View>

              <Divider />

              <View style={styles.footerContact}>
                <Text style={styles.footerText}>
                  {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
                </Text>
                <Pressable
                  onPress={() => openExternal(BUSINESS.phoneHref, 'Could not open the dialer.')}
                >
                  <Text style={styles.footerLink}>{BUSINESS.phoneDisplay}</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    openExternal(`mailto:${BUSINESS.email}`, 'Could not open your mail app.')
                  }
                >
                  <Text style={styles.footerLink}>{BUSINESS.email.toUpperCase()}</Text>
                </Pressable>
              </View>
            </View>
          )}
        </ScrollView>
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
        items={checkoutItems}
        onClose={() => setCheckoutOpen(false)}
        onOrderSent={(message) => {
          cart.clear();
          setCartStatus('');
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
    paddingBottom: 24,
  },
  main: {
    paddingHorizontal: 18,
    paddingTop: 6,
    maxWidth: 760,
    width: '100%',
    alignSelf: 'center',
  },
  gallery: {
    marginBottom: 16,
  },
  selectedImageWrap: {
    aspectRatio: 1.12,
    backgroundColor: '#F7F5EF',
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.12)',
    borderRadius: 20,
    padding: 16,
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  thumbnails: {
    gap: 8,
    paddingTop: 10,
    paddingBottom: 2,
  },
  thumbnail: {
    width: 66,
    height: 66,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.18)',
    backgroundColor: '#F7F5EF',
    padding: 4,
    overflow: 'hidden',
  },
  thumbnailActive: {
    borderWidth: 2,
    borderColor: colors.red,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },
  galleryDisclaimer: {
    marginTop: 8,
    fontFamily: fonts.condensed,
    fontSize: 12.5,
    color: colors.muted,
  },
  artworkCard: {
    marginBottom: 16,
    minHeight: 260,
    borderRadius: 16,
    backgroundColor: colors.beige,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
  },
  productHeroPhoto: {
    width: '24%',
    height: 230,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 4,
  },
  eyebrow: {
    flex: 1,
    marginTop: 8,
    fontFamily: fonts.condensedBold,
    fontSize: 12,
    letterSpacing: 1.2,
    color: colors.olive,
  },
  shareButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F0EEE9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productTitle: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 34,
    letterSpacing: -0.8,
    color: colors.ink,
    marginTop: 4,
  },
  rating: {
    marginTop: 8,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    color: colors.muted,
  },
  stars: {
    color: '#D99A22',
    letterSpacing: 1,
  },
  pricePanel: {
    marginTop: 14,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#D8C9A6',
    borderRadius: 16,
    backgroundColor: colors.white,
    gap: 8,
  },
  pricePanelTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  priceCaption: {
    marginBottom: 2,
    fontFamily: fonts.condensedBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.muted,
  },
  price: {
    fontFamily: fonts.display,
    fontSize: 31,
    letterSpacing: -1,
    color: '#164D3E',
  },
  discountBadge: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: '#F6E8B4',
  },
  discountText: {
    fontFamily: fonts.displayBold,
    fontSize: 13,
    color: '#574415',
  },
  discountAmount: {
    marginTop: 1,
    fontFamily: fonts.condensedSemi,
    fontSize: 12,
    color: '#574415',
  },
  priceMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  unitRate: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: colors.olive,
  },
  mrp: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13,
    color: '#888',
    textDecorationLine: 'line-through',
  },
  taxNote: {
    marginTop: 5,
    fontFamily: fonts.condensed,
    fontSize: 12,
    color: '#777',
  },
  availability: {
    marginTop: 10,
    marginBottom: 16,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    color: colors.muted,
  },
  fieldLabel: {
    fontFamily: fonts.condensedBold,
    fontSize: 12.5,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: colors.olive,
    marginBottom: 8,
  },
  variantGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
    marginBottom: 16,
  },
  variant: {
    width: '48.8%',
    minHeight: 96,
    borderWidth: 1,
    borderColor: '#C7C9C5',
    borderRadius: 7,
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 2,
  },
  variantActive: {
    borderWidth: 2,
    borderColor: '#14654D',
    backgroundColor: '#F3FBF7',
  },
  variantName: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13.5,
    lineHeight: 16,
    color: '#333',
  },
  variantPrice: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.olive,
  },
  variantMeta: {
    fontFamily: fonts.condensed,
    fontSize: 12,
    color: '#666',
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  variantOff: {
    fontFamily: fonts.condensedBold,
    fontSize: 11.5,
    color: '#276843',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  quantity: {
    width: 126,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.24)',
    borderRadius: 13,
    backgroundColor: colors.white,
    paddingHorizontal: 10,
  },
  quantitySymbol: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.espresso,
  },
  quantityValue: {
    fontFamily: fonts.condensedBold,
    fontSize: 17,
    color: colors.espresso,
  },
  purchaseActions: {
    flexDirection: 'row',
    gap: 10,
  },
  addButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 0.4,
    color: colors.white,
  },
  buyButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: colors.olive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyButtonText: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 0.4,
    color: colors.white,
  },
  lineTotal: {
    marginTop: 10,
    fontFamily: fonts.condensedSemi,
    fontSize: 14.5,
    color: colors.muted,
  },
  lineTotalAmount: {
    color: colors.olive,
    fontFamily: fonts.condensedBold,
  },
  cartStatus: {
    marginTop: 6,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    color: '#276843',
  },
  cartButton: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingVertical: 6,
  },
  cartButtonText: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    letterSpacing: 0.8,
    color: colors.olive,
    textDecorationLine: 'underline',
  },
  cartCount: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.olive,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  cartCountText: {
    fontFamily: fonts.condensedBold,
    fontSize: 12,
    color: colors.white,
  },
  cartSubtotal: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: colors.olive,
  },
  paymentNote: {
    marginTop: 10,
    fontFamily: fonts.condensedSemi,
    fontSize: 12,
    letterSpacing: 0.6,
    color: colors.olive,
  },
  shortDescription: {
    marginTop: 20,
    gap: 8,
  },
  shortDescriptionTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: '#292929',
  },
  shortDescriptionCopy: {
    fontFamily: fonts.condensed,
    fontSize: 15,
    lineHeight: 21,
    color: '#555',
  },
  serviceBenefits: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginTop: 30,
    marginBottom: 20,
  },
  serviceBenefit: {
    width: '48%',
    alignItems: 'center',
    gap: 4,
  },
  serviceIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#276653',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceIconText: {
    fontFamily: fonts.condensedBold,
    fontSize: 20,
    color: '#276653',
  },
  serviceTitle: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: '#276653',
    textAlign: 'center',
  },
  serviceCopy: {
    fontFamily: fonts.condensed,
    fontSize: 12.5,
    lineHeight: 16,
    color: '#555',
    textAlign: 'center',
  },
  highlights: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginTop: 16,
    marginBottom: 16,
  },
  highlightCard: {
    width: '48.8%',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.beige,
  },
  highlightImage: {
    width: '100%',
    aspectRatio: 1.35,
  },
  highlightCaption: {
    paddingHorizontal: 10,
    paddingVertical: 9,
    gap: 2,
  },
  highlightTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    letterSpacing: -0.3,
    color: colors.olive,
  },
  highlightCopy: {
    fontFamily: fonts.condensedSemi,
    fontSize: 12.5,
    lineHeight: 16,
    color: colors.muted,
  },
  information: {
    marginTop: 18,
  },
  usesBlock: {
    marginBottom: 22,
    gap: 4,
  },
  infoHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.olive,
  },
  infoCopy: {
    fontFamily: fonts.condensed,
    fontSize: 15,
    lineHeight: 22,
    color: colors.espresso,
  },
  tabs: {
    flexDirection: 'row',
    gap: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(76, 85, 32, 0.18)',
  },
  tab: {
    paddingVertical: 11,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.red,
  },
  tabLabel: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    letterSpacing: 0.5,
    color: colors.olive,
  },
  tabLabelActive: {
    color: colors.red,
  },
  tabPanel: {
    paddingVertical: 18,
    gap: 10,
  },
  benefits: {
    gap: 12,
    marginBottom: 18,
  },
  benefit: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  benefitMark: {
    fontSize: 18,
    color: colors.olive,
  },
  benefitBody: {
    flex: 1,
    gap: 3,
  },
  benefitTitle: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    color: colors.espresso,
  },
  shelfLifeTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.olive,
    textAlign: 'center',
  },
  shelfLifeCopy: {
    textAlign: 'center',
  },
  detail: {
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.2)',
    borderRadius: 9,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  detailHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  detailHeadOpen: {
    backgroundColor: colors.olive,
  },
  detailQuestion: {
    flex: 1,
    fontFamily: fonts.condensedBold,
    fontSize: 15,
    color: colors.olive,
  },
  detailQuestionOpen: {
    color: colors.white,
  },
  detailMarker: {
    fontFamily: fonts.displayBold,
    fontSize: 16,
    color: colors.olive,
  },
  detailAnswer: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontFamily: fonts.condensed,
    fontSize: 15,
    lineHeight: 21,
    color: colors.espresso,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 18,
  },
  footerContact: {
    alignItems: 'center',
    gap: 5,
    paddingBottom: 8,
  },
  footerText: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: colors.olive,
    textAlign: 'center',
  },
  footerLink: {
    fontFamily: fonts.condensedBold,
    fontSize: 13.5,
    letterSpacing: 0.7,
    color: colors.red,
    textAlign: 'center',
  },
  unavailable: {
    paddingHorizontal: 28,
    paddingTop: 46,
    paddingBottom: 60,
    alignItems: 'center',
    gap: 14,
    maxWidth: 620,
    alignSelf: 'center',
  },
  unavailableTitle: {
    fontFamily: fonts.display,
    fontSize: 25,
    letterSpacing: -0.8,
    lineHeight: 30,
    textAlign: 'center',
    color: colors.olive,
  },
  unavailableCopy: {
    fontFamily: fonts.condensed,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.espresso,
    marginBottom: 4,
  },
});
