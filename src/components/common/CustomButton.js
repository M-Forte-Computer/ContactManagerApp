import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, Fonts, Spacing } from '../../styles/globalStyles';

const CustomButton = ({ title, onPress, loading = false, disabled = false, style, textStyle }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        disabled ? styles.disabled : {},
        style
      ]}
      onPress={!disabled ? onPress : null}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {loading ? (
        <ActivityIndicator color={Colors.text.light} />
      ) : (
        <Text style={[styles.text, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Colors.text.light,
    fontSize: Fonts.medium,
    fontWeight: 'bold',
  },
  disabled: {
    backgroundColor: Colors.border,
  },
});

export default CustomButton;
