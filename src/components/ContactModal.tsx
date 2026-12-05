import React, { useEffect, useState } from 'react';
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

import { colors, fonts } from '../theme';
import { FormField } from './FormField';
import { PillButton } from './PillButton';

export interface InquiryValues {
  name: string;
  email: string;
  project: string;
}

interface ContactModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: InquiryValues) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactModal({ visible, onClose, onSubmit }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryValues, string>>>({});

  useEffect(() => {
    if (visible) setErrors({});
  }, [visible]);

  const handleSubmit = () => {
    const nextErrors: Partial<Record<keyof InquiryValues, string>> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (project.trim().length < 3) {
      nextErrors.project = 'Tell us which oils or cashew packs you would like.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({ name: name.trim(), email: email.trim(), project: project.trim() });
    setName('');
    setEmail('');
    setProject('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close inquiry form"
        />
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.eyebrow}>SEMMAN KIRAMAM · INQUIRY</Text>
            <Text style={styles.title}>Tell us what you need.</Text>
            <Text style={styles.subtitle}>
              We are pressing our launch batches now. Share the oils or cashew packs you would
              like to try and our Panruti mill team will reply.
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close inquiry form"
              hitSlop={8}
              onPress={onClose}
              style={styles.close}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.form}
            showsVerticalScrollIndicator={false}
          >
            <FormField
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              error={errors.name}
              maxLength={80}
            />
            <FormField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Work or personal email"
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              maxLength={120}
            />
            <FormField
              label="What would you like in our next press?"
              value={project}
              onChangeText={setProject}
              placeholder="E.g. 1L sunflower oil, 500ML groundnut oil & 500G W180 cashews"
              error={errors.project}
              multiline
              maxLength={500}
            />

            <PillButton
              label="Send inquiry"
              onPress={handleSubmit}
              variant="primary"
              style={styles.submit}
            />
            <Text style={styles.note}>
              No spam. Our founders reply personally, usually the same day.
            </Text>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(58, 34, 14, 0.58)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '86%',
    backgroundColor: colors.cream,
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardHeader: {
    backgroundColor: colors.beige,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 16,
  },
  eyebrow: {
    fontFamily: fonts.condensedBold,
    fontSize: 12,
    letterSpacing: 1.4,
    color: colors.red,
  },
  title: {
    marginTop: 4,
    fontFamily: fonts.display,
    fontSize: 24,
    letterSpacing: -0.8,
    color: colors.olive,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.3,
    color: colors.olive,
  },
  close: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 22,
    color: colors.olive,
  },
  form: {
    padding: 22,
    paddingBottom: 26,
  },
  submit: {
    width: '100%',
  },
  note: {
    marginTop: 12,
    textAlign: 'center',
    fontFamily: fonts.condensedSemi,
    fontSize: 12.5,
    letterSpacing: 0.4,
    color: colors.muted,
  },
});
