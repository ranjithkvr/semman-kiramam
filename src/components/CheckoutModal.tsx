import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BUSINESS } from '../data/business';
import type { CartItem } from '../types';
import { colors, fonts } from '../theme';
import { formatRupees } from '../utils/format';
import { openExternal, upiPaymentUrl, whatsAppUrl } from '../utils/links';
import { FormField } from './FormField';
import { PillButton } from './PillButton';

type PaymentMethod = 'GPay' | 'WhatsApp Pay';

interface CheckoutModalProps {
  visible: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderSent: (message: string) => void;
}

const PHONE_RE = /^[+]?[\d\s-]{10,15}$/;

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  payment?: string;
  confirm?: string;
}

export function CheckoutModal({ visible, items, onClose, onOrderSent }: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | ''>('');
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0),
    [items]
  );

  useEffect(() => {
    if (visible) setErrors({});
  }, [visible]);

  const formatLines = () =>
    items.map(
      (item) =>
        `${item.variant.name} × ${item.quantity} — ${formatRupees(
          item.variant.price * item.quantity
        )}`
    );

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Enter your name.';
    if (!PHONE_RE.test(phone.trim())) next.phone = 'Enter a valid phone number.';
    if (address.trim().length < 8) next.address = 'Enter a complete delivery address.';
    if (!paymentMethod) next.payment = 'Choose GPay or WhatsApp Pay.';
    if (!confirmed) next.confirm = 'Please confirm your payment first.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePayWithUpi = async () => {
    if (!total) return;
    setPaymentMethod('GPay');
    await openExternal(
      upiPaymentUrl(total),
      'No UPI app was found on this device. Open GPay manually and pay to ' +
        `${BUSINESS.upiId}, then confirm below.`
    );
  };

  const handlePayWithWhatsApp = async () => {
    setPaymentMethod('WhatsApp Pay');
    const message = [
      'Hello Semman Kiramam, I would like to pay for my order using WhatsApp Pay.',
      ...formatLines(),
      `Total: ${formatRupees(total)}`,
    ].join('\n');
    await openExternal(
      whatsAppUrl(message),
      'WhatsApp is not available on this device. Open it manually, then confirm below.'
    );
  };

  const handleSubmit = async () => {
    if (items.length === 0) return;
    if (!validate()) return;

    const message = [
      'Hello Semman Kiramam,',
      '',
      'I have completed the payment. Here are my order details:',
      ...formatLines(),
      `Amount paid: ${formatRupees(total)}`,
      `Payment method: ${paymentMethod}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Delivery address: ${address.trim()}`,
    ].join('\n');

    const opened = await openExternal(
      whatsAppUrl(message),
      'WhatsApp is not available on this device. Please contact us at ' +
        BUSINESS.whatsappDisplay
    );

    if (opened) {
      onOrderSent('Order ready in WhatsApp. Send the message to confirm.');
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>RETAIL & WHOLESALE</Text>
            <Text style={styles.title}>Complete your order</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close order form"
            hitSlop={8}
            onPress={onClose}
            style={styles.close}
          >
            <Text style={styles.closeText}>×</Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>Your order</Text>
              {items.map((item) => (
                <View key={item.key} style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>
                    {item.variant.name} × {item.quantity}
                  </Text>
                  <Text style={styles.summaryAmount}>
                    {formatRupees(item.variant.price * item.quantity)}
                  </Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>{formatRupees(total)}</Text>
              </View>
            </View>

            <FormField
              label="Customer name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              error={errors.name}
              maxLength={80}
            />
            <FormField
              label="Phone number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 98422 60710"
              error={errors.phone}
              keyboardType="phone-pad"
              maxLength={16}
            />
            <FormField
              label="Delivery address"
              value={address}
              onChangeText={setAddress}
              placeholder="House, street, city, pincode"
              error={errors.address}
              multiline
              maxLength={300}
            />

            <Text style={styles.paymentHeading}>Payment</Text>
            <Text style={styles.paymentCopy}>
              Pay the confirmed order amount using one of these options.
            </Text>
            <View style={styles.paymentOptions}>
              <Pressable
                accessibilityRole="button"
                onPress={handlePayWithUpi}
                style={[
                  styles.paymentOption,
                  paymentMethod === 'GPay' && styles.paymentOptionActive,
                ]}
              >
                <Text style={styles.paymentName}>GPay</Text>
                <Text style={styles.paymentHint}>Pay via UPI</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={handlePayWithWhatsApp}
                style={[
                  styles.paymentOption,
                  paymentMethod === 'WhatsApp Pay' && styles.paymentOptionActive,
                ]}
              >
                <Text style={styles.paymentName}>WhatsApp Pay</Text>
                <Text style={styles.paymentHint}>Open payment chat</Text>
              </Pressable>
            </View>
            {errors.payment ? <Text style={styles.error}>{errors.payment}</Text> : null}

            <FormField
              label="Amount paid (₹)"
              value={total ? String(total) : ''}
              onChangeText={() => undefined}
              editable={false}
            />
            <FormField
              label="Payment method"
              value={paymentMethod}
              onChangeText={() => undefined}
              placeholder="Choose a payment option above"
              editable={false}
            />

            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: confirmed }}
              onPress={() => setConfirmed((value) => !value)}
              style={styles.confirmRow}
            >
              <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
                {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
              </View>
              <Text style={styles.confirmText}>
                I confirm that I have completed the payment.
              </Text>
            </Pressable>
            {errors.confirm ? <Text style={styles.error}>{errors.confirm}</Text> : null}

            <PillButton
              label="Send order on WhatsApp"
              onPress={handleSubmit}
              variant="primary"
              style={styles.submit}
            />
            <Text style={styles.note}>Orders are sent only after payment confirmation.</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  eyebrow: {
    fontFamily: fonts.condensedBold,
    fontSize: 12,
    letterSpacing: 1.3,
    color: colors.red,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    letterSpacing: -0.7,
    color: colors.espresso,
  },
  close: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.beige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 24,
    color: colors.espresso,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  summary: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 20,
  },
  summaryTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.espresso,
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  summaryLabel: {
    flex: 1,
    fontFamily: fonts.condensedSemi,
    fontSize: 14.5,
    color: colors.espresso,
  },
  summaryAmount: {
    fontFamily: fonts.condensedBold,
    fontSize: 14.5,
    color: colors.espresso,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  totalLabel: {
    fontFamily: fonts.condensedBold,
    fontSize: 15,
    letterSpacing: 0.5,
    color: colors.olive,
  },
  totalAmount: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.olive,
  },
  paymentHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.espresso,
    marginBottom: 4,
  },
  paymentCopy: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13.5,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.olive,
    marginBottom: 10,
  },
  paymentOptions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 6,
  },
  paymentOption: {
    flex: 1,
    minHeight: 70,
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.24)',
    borderRadius: 12,
    backgroundColor: colors.white,
    padding: 12,
    justifyContent: 'center',
    gap: 3,
  },
  paymentOptionActive: {
    borderColor: colors.red,
    borderWidth: 2,
    backgroundColor: '#FFF3EC',
  },
  paymentName: {
    fontFamily: fonts.displayBold,
    fontSize: 15,
    color: colors.olive,
  },
  paymentHint: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13,
    color: colors.muted,
  },
  error: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13,
    color: colors.red,
    marginBottom: 10,
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 2,
    marginBottom: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.olive,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: colors.red,
    borderColor: colors.red,
  },
  checkmark: {
    color: colors.white,
    fontSize: 13,
    lineHeight: 15,
  },
  confirmText: {
    flex: 1,
    fontFamily: fonts.condensedSemi,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.olive,
  },
  submit: {
    marginTop: 8,
    width: '100%',
  },
  note: {
    marginTop: 10,
    textAlign: 'center',
    fontFamily: fonts.condensedSemi,
    fontSize: 12.5,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.espresso,
  },
});
