import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Faq } from '../data/faqs';
import { colors, fonts } from '../theme';

interface FaqItemProps {
  faq: Faq;
  isOpen: boolean;
  onToggle: () => void;
}

export function FaqItem({ faq, isOpen, onToggle }: FaqItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: isOpen }}
      onPress={onToggle}
      style={[styles.item, isOpen && styles.itemOpen]}
    >
      <View style={styles.head}>
        <Text style={[styles.question, isOpen && styles.questionOpen]}>{faq.question}</Text>
        <Text style={[styles.marker, isOpen && styles.markerOpen]}>{isOpen ? '−' : '+'}</Text>
      </View>
      {isOpen ? <Text style={styles.answer}>{faq.answer}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.beigeDeep,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  itemOpen: {
    backgroundColor: colors.cream,
    shadowColor: '#3A220E',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  question: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 16.5,
    letterSpacing: -0.3,
    color: colors.olive,
  },
  questionOpen: {
    color: colors.red,
  },
  marker: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    color: colors.olive,
  },
  markerOpen: {
    color: colors.red,
  },
  answer: {
    marginTop: 10,
    fontFamily: fonts.condensedSemi,
    fontSize: 14.5,
    lineHeight: 21,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.olive,
  },
});
