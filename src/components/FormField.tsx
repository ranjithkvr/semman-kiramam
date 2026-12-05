import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from 'react-native';

import { colors, fonts } from '../theme';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  editable?: boolean;
}

export function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  multiline,
  keyboardType,
  maxLength,
  autoCapitalize = 'sentences',
  editable = true,
}: FormFieldProps) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(76, 85, 32, 0.45)"
        style={[
          styles.input,
          multiline && styles.multiline,
          !editable && styles.readonly,
          !!error && styles.inputError,
        ]}
        multiline={multiline}
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoCapitalize={autoCapitalize}
        editable={editable}
        textAlignVertical={multiline ? 'top' : 'center'}
        accessibilityLabel={label}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 6,
    marginBottom: 14,
  },
  label: {
    fontFamily: fonts.condensedBold,
    fontSize: 12.5,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: colors.olive,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(76, 85, 32, 0.28)',
    borderRadius: 10,
    backgroundColor: colors.white,
    color: colors.espresso,
    fontFamily: fonts.condensedSemi,
    fontSize: 16,
    letterSpacing: 0.3,
    paddingHorizontal: 13,
    paddingVertical: 11,
    minHeight: 46,
  },
  multiline: {
    minHeight: 88,
    paddingTop: 11,
  },
  readonly: {
    backgroundColor: '#F0EEE9',
    color: colors.espresso,
  },
  inputError: {
    borderColor: colors.red,
  },
  error: {
    fontFamily: fonts.condensedSemi,
    fontSize: 12.5,
    color: colors.red,
  },
});
