import React, { useContext } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';

export const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  style,
  inputStyle,
}) => {
  const { themeMode } = useContext(AppContext);
  const activeColors = colors[themeMode];

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={[styles.label, { color: activeColors.text }]}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: activeColors.inputBackground,
            color: activeColors.text,
            borderColor: error ? activeColors.error : activeColors.border,
          },
          multiline && { height: 100, textAlignVertical: 'top' },
          inputStyle,
        ]}
        placeholder={placeholder}
        placeholderTextColor={activeColors.mutedText}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        autoCapitalize="none"
      />
      {error && <Text style={[styles.errorText, { color: activeColors.error }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  label: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.semiBold,
    marginBottom: theme.spacing.xs,
  },
  input: {
    height: 52,
    borderRadius: theme.roundness.lg,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.typography.bodyLarge.fontSize,
    borderWidth: 1,
  },
  errorText: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.medium,
    marginTop: theme.spacing.xs,
  },
});

export default InputField;
