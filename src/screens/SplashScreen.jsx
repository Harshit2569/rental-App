import React, { useEffect, useContext } from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';

export const SplashScreen = ({ navigation }) => {
  const { themeMode } = useContext(AppContext);
  const activeColors = colors[themeMode];

  useEffect(() => {
    const timer = setTimeout(() => {
      // Directs the user to the Login screen
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <View style={styles.content}>
        <View style={[styles.logoCircle, { backgroundColor: activeColors.primary }]}>
          <Text style={styles.logoIcon}>🏠</Text>
        </View>
        <Text style={[styles.brand, { color: activeColors.text }]}>RentEase</Text>
        <Text style={[styles.tagline, { color: activeColors.mutedText }]}>
          Find Your Dream Home Effortlessly
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: activeColors.mutedText }]}>
          Bare React Native • Version 1.0.0
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: theme.roundness.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  logoIcon: {
    fontSize: 42,
  },
  brand: {
    fontSize: theme.typography.h1.fontSize,
    fontWeight: theme.typography.bold,
    letterSpacing: -1,
    marginBottom: theme.spacing.xs,
  },
  tagline: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.medium,
  },
  footer: {
    position: 'absolute',
    bottom: theme.spacing.xl,
  },
  footerText: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.regular,
  },
});

export default SplashScreen;
