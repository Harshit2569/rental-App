import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';

export const Header = ({ title, subtitle, onBackPress, rightComponent }) => {
  const { themeMode, toggleTheme } = useContext(AppContext);
  const activeColors = colors[themeMode];

  return (
    <View style={[styles.container, { borderBottomColor: activeColors.border }]}>
      <View style={styles.leftGroup}>
        {onBackPress && (
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: activeColors.inputBackground }]}
            onPress={onBackPress}
          >
            <Text style={{ color: activeColors.text, fontSize: 18 }}>◀</Text>
          </TouchableOpacity>
        )}
        <View style={styles.titleGroup}>
          <Text style={[styles.title, { color: activeColors.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: activeColors.mutedText }]}>{subtitle}</Text>
          )}
        </View>
      </View>

      <View style={styles.rightActions}>
        {rightComponent ? (
          rightComponent
        ) : (
          <TouchableOpacity
            style={[styles.themeToggle, { backgroundColor: activeColors.inputBackground }]}
            onPress={toggleTheme}
          >
            <Text style={{ fontSize: 20 }}>{themeMode === 'light' ? '🌙' : '☀️'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.containerMargin,
    borderBottomWidth: 1,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: theme.roundness.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  titleGroup: {
    justifyContent: 'center',
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
  },
  subtitle: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.regular,
    marginTop: 2,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeToggle: {
    width: 44,
    height: 44,
    borderRadius: theme.roundness.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
