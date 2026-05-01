import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { CustomButton } from '../components/CustomButton';

export const ProfileScreen = ({ navigation }) => {
  const { themeMode, user, setUser, toggleTheme } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const handleLogout = () => {
    setUser(null);
    navigation.replace('Login');
  };

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header title="My Profile" subtitle="Account & preferences" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={[styles.profileCard, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
          <Image
            source={{
              uri: user
                ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
                : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
            }}
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: activeColors.text }]}>
              {user ? user.name : 'Guest User'}
            </Text>
            <Text style={[styles.userEmail, { color: activeColors.mutedText }]}>
              {user ? user.email : 'Log in to view complete details'}
            </Text>
          </View>
        </View>

        {/* Preference Settings Options */}
        <View style={styles.optionsGroup}>
          <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Settings & Themes</Text>

          {/* Theme Mode Toggle Row */}
          <TouchableOpacity
            style={[styles.optionItem, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}
            onPress={toggleTheme}
          >
            <View style={styles.optionLeft}>
              <Text style={styles.optionIcon}>{themeMode === 'light' ? '🌙' : '☀️'}</Text>
              <Text style={[styles.optionLabel, { color: activeColors.text }]}>
                Switch to {themeMode === 'light' ? 'Dark' : 'Light'} Mode
              </Text>
            </View>
            <Text style={[styles.optionArrow, { color: activeColors.mutedText }]}>➔</Text>
          </TouchableOpacity>

          {/* Account Verification Indicator */}
          {user && (
            <View style={[styles.optionItem, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <View style={styles.optionLeft}>
                <Text style={styles.optionIcon}>🛡️</Text>
                <Text style={[styles.optionLabel, { color: activeColors.text }]}>
                  Account Verification Status
                </Text>
              </View>
              <Text style={{ color: activeColors.accent, fontWeight: theme.typography.bold }}>
                Verified
              </Text>
            </View>
          )}

          {/* About App Modal/Info Row */}
          <View style={[styles.optionItem, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
            <View style={styles.optionLeft}>
              <Text style={styles.optionIcon}>ℹ️</Text>
              <Text style={[styles.optionLabel, { color: activeColors.text }]}>
                RentEase App Version
              </Text>
            </View>
            <Text style={{ color: activeColors.mutedText, fontWeight: theme.typography.medium }}>
              v1.0.0
            </Text>
          </View>
        </View>

        {/* Auth CTAs */}
        <View style={styles.actionContainer}>
          {user ? (
            <CustomButton
              title="Sign Out"
              variant="danger"
              onPress={handleLogout}
            />
          ) : (
            <CustomButton
              title="Log In / Sign Up"
              variant="primary"
              onPress={() => navigation.navigate('Login')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.roundness.xl,
    borderWidth: 1,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: theme.roundness.full,
    marginRight: theme.spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
  },
  userEmail: {
    fontSize: theme.typography.bodyMedium.fontSize,
    marginTop: 2,
  },
  optionsGroup: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.sm,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.roundness.lg,
    borderWidth: 1,
    marginBottom: theme.spacing.sm,
    elevation: 1,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 20,
    marginRight: theme.spacing.sm,
  },
  optionLabel: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.medium,
  },
  optionArrow: {
    fontSize: 16,
  },
  actionContainer: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.xl,
  },
});

export default ProfileScreen;
