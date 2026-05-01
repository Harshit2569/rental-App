import React, { useContext } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';

export const CustomButton = ({
  title,
  onPress,
  variant = 'primary', // 'primary', 'secondary', 'accent', 'danger'
  style,
  textStyle,
  disabled = false,
}) => {
  const { themeMode } = useContext(AppContext);
  const activeColors = colors[themeMode];

  let buttonStyles = [styles.baseButton];
  let titleStyles = [styles.baseTitle];

  if (variant === 'primary') {
    buttonStyles.push({ backgroundColor: activeColors.primary });
    titleStyles.push({ color: activeColors.white });
  } else if (variant === 'secondary') {
    buttonStyles.push({
      backgroundColor: activeColors.surface,
      borderColor: activeColors.border,
      borderWidth: 1,
    });
    titleStyles.push({ color: activeColors.text });
  } else if (variant === 'accent') {
    buttonStyles.push({ backgroundColor: activeColors.accent });
    titleStyles.push({ color: activeColors.white });
  } else if (variant === 'danger') {
    buttonStyles.push({ backgroundColor: activeColors.error });
    titleStyles.push({ color: activeColors.white });
  }

  if (disabled) {
    buttonStyles.push({ opacity: 0.5 });
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[buttonStyles, style]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[titleStyles, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    height: 54,
    borderRadius: theme.roundness.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    flexDirection: 'row',
  },
  baseTitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bold,
  },
});

export default CustomButton;
