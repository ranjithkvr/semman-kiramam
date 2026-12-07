import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { CartItem } from '../types';
import { IMAGES, isImageKey } from '../data/images';
import { PRODUCTS } from '../data/products';
import { colors, fonts } from '../theme';
import { formatRupees } from '../utils/format';
import { PillButton } from './PillButton';

interface CartModalProps {
  visible: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}

export function CartModal({
  visible,
  items,
  total,
  onClose,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartModalProps) {
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue shopping"
            hitSlop={8}
            onPress={onClose}
            style={styles.back}
          >
            <MaterialIcons name="arrow-back" size={22} color={colors.olive} />
          </Pressable>
          <View style={styles.headerCenter}>
            <Text style={styles.title}>Your cart</Text>
            <Text style={styles.count}>
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </Text>
          </View>
          <View style={styles.headerBalance} />
        </View>

        <View style={styles.notice}>
          <MaterialIcons name="verified" size={15} color="#E3D394" />
          <Text style={styles.noticeText}>
            Freshly packed after your order is confirmed
          </Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {items.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptyCopy}>Add an oil or cashew pack to get started.</Text>
              <PillButton
                label="Continue shopping"
                onPress={onClose}
                style={styles.emptyCta}
              />
            </View>
          ) : (
            <>
              <View style={styles.list}>
                {items.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  const imageKey = isImageKey(item.variant.imageKey)
                    ? item.variant.imageKey
                    : isImageKey(product?.imageKey)
                      ? product.imageKey
                      : undefined;
                  const imageSource = imageKey ? IMAGES[imageKey] : undefined;
                  return (
                    <View key={item.key} style={styles.line}>
                      <View style={styles.lineMedia}>
                        {imageSource ? (
                          <Image
                            source={imageSource}
                            style={styles.lineImage}
                            resizeMode="contain"
                          />
                        ) : (
                          <View style={[styles.lineImage, styles.lineImageFallback]} />
                        )}
                      </View>
                      <View style={styles.lineMain}>
                        <View style={styles.lineTop}>
                          <View style={styles.lineInfo}>
                            <Text style={styles.lineName} numberOfLines={2}>{item.productName}</Text>
                            <Text style={styles.lineVariant}>{item.variant.name}</Text>
                            <Text style={styles.lineUnit}>{formatRupees(item.variant.price)}</Text>
                          </View>
                          <Text style={styles.lineTotal}>{formatRupees(item.variant.price * item.quantity)}</Text>
                        </View>

                        <View style={styles.lineControls}>
                          <View style={styles.qty}>
                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`Decrease quantity for ${item.productName}`}
                              onPress={() => onUpdateQuantity(item.key, item.quantity - 1)}
                              style={styles.qtyBtn}
                            >
                              <MaterialIcons
                                name="remove"
                                size={18}
                                color={colors.red}
                              />
                            </Pressable>
                            <Text style={styles.qtyValue}>{item.quantity}</Text>
                            <Pressable
                              accessibilityRole="button"
                              accessibilityLabel={`Increase quantity for ${item.productName}`}
                              onPress={() => onUpdateQuantity(item.key, item.quantity + 1)}
                              style={styles.qtyBtn}
                            >
                              <MaterialIcons
                                name="add"
                                size={18}
                                color={colors.red}
                              />
                            </Pressable>
                          </View>

                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Remove ${item.productName}`}
                            onPress={() => onRemove(item.key)}
                            hitSlop={6}
                          >
                            <Text style={styles.remove}>Remove</Text>
                          </Pressable>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>

              <View style={styles.summary}>
                <Text style={styles.summaryTitle}>Order summary</Text>
                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Items subtotal</Text>
                  <Text style={styles.totalAmount}>{formatRupees(total)}</Text>
                </View>
                <Text style={styles.deliveryNote}>
                  Delivery charges and timing are confirmed on WhatsApp after you
                  share your address.
                </Text>
              </View>
            </>
          )}
        </ScrollView>

        {items.length > 0 ? (
          <View style={styles.bottomBar}>
            <View style={styles.bottomTotal}>
              <View>
                <Text style={styles.bottomTotalLabel}>Items total</Text>
                <Text style={styles.bottomTotalHint}>Delivery confirmed on WhatsApp</Text>
              </View>
              <Text style={styles.bottomTotalAmount}>{formatRupees(total)}</Text>
            </View>
            <PillButton
              label="Continue to checkout"
              onPress={onCheckout}
              style={styles.checkoutBtn}
            />
          </View>
        ) : null}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F5F1' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E7E1',
  },
  back: {
    width: 36,
    height: 38,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerBalance: {
    width: 36,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 17,
    color: colors.espresso,
    textTransform: 'capitalize',
  },
  count: {
    marginTop: 1,
    fontFamily: fonts.condensed,
    fontSize: 12,
    color: colors.muted,
  },
  notice: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    backgroundColor: '#175D4B',
  },
  noticeText: {
    fontFamily: fonts.condensedBold,
    fontSize: 12.5,
    letterSpacing: 0.2,
    color: colors.white,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 13,
    paddingBottom: 20,
  },
  empty: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 44,
    gap: 10,
    borderRadius: 18,
    backgroundColor: colors.white,
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.espresso,
  },
  emptyCopy: {
    fontFamily: fonts.condensedSemi,
    fontSize: 15,
    color: colors.muted,
    textAlign: 'center',
  },
  emptyCta: { marginTop: 10, minWidth: 220 },
  list: {
    gap: 10,
  },
  line: {
    padding: 11,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ECEAE4',
    backgroundColor: colors.white,
  },
  lineMedia: {
    width: 64,
    height: 70,
    borderRadius: 11,
    overflow: 'hidden',
    backgroundColor: '#F6F4EF',
  },
  lineImage: { width: '100%', height: '100%' },
  lineImageFallback: { backgroundColor: colors.beige },
  lineMain: { flex: 1, minWidth: 0, gap: 7 },
  lineTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  lineInfo: { flex: 1, minWidth: 0, gap: 2 },
  lineName: {
    fontFamily: fonts.displayBold,
    fontSize: 13,
    color: colors.espresso,
    lineHeight: 17,
  },
  lineVariant: { fontFamily: fonts.condensed, fontSize: 12.5, color: colors.muted },
  lineUnit: { fontFamily: fonts.condensedSemi, fontSize: 12, color: colors.olive },
  lineTotal: {
    fontFamily: fonts.displayBold,
    fontSize: 13.5,
    color: colors.espresso,
  },
  lineControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  qty: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8B5A9',
    borderRadius: 999,
    backgroundColor: '#FFF7F4',
    overflow: 'hidden',
  },
  qtyBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  qtyValue: {
    minWidth: 25,
    textAlign: 'center',
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    color: colors.espresso,
  },
  remove: {
    fontFamily: fonts.condensedSemi,
    fontSize: 12,
    color: colors.redDeep,
  },
  summary: {
    marginTop: 12,
    padding: 14,
    borderRadius: 15,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#ECEAE4',
  },
  summaryTitle: {
    marginBottom: 8,
    fontFamily: fonts.displayBold,
    fontSize: 15,
    color: colors.espresso,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  totalLabel: {
    fontFamily: fonts.condensed,
    fontSize: 13,
    color: colors.muted,
  },
  totalAmount: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13,
    color: colors.espresso,
  },
  deliveryNote: {
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#ECEAE4',
    fontFamily: fonts.condensed,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.muted,
  },
  bottomBar: {
    paddingHorizontal: 15,
    paddingTop: 11,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: '#E8E7E1',
    backgroundColor: colors.white,
  },
  bottomTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  bottomTotalLabel: {
    fontFamily: fonts.displayBold,
    fontSize: 14,
    color: colors.espresso,
  },
  bottomTotalHint: {
    marginTop: 1,
    fontFamily: fonts.condensed,
    fontSize: 11.5,
    color: colors.muted,
  },
  bottomTotalAmount: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    color: colors.green,
  },
  checkoutBtn: { width: '100%' },
});
