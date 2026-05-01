import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { CustomButton } from '../components/CustomButton';

export const OwnerDetailScreen = ({ route, navigation }) => {
  const { themeMode } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const { owner } = route.params;

  const handleContact = (type) => {
    Alert.alert(
      'Connecting...',
      `Connecting with ${owner.name} via ${type === 'call' ? 'Direct Phone' : 'Email Messenger'}.`,
      [{ text: 'Dismiss', style: 'cancel' }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header title="Owner Profile" subtitle="Listing contact" onBackPress={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.profileGroup, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
          <View style={styles.imageWrapper}>
            <Image source={{ uri: owner.avatar }} style={styles.avatar} />
            {owner.verified && (
              <View style={[styles.verifiedBadge, { backgroundColor: activeColors.accent }]}>
                <Text style={{ fontSize: 14 }}>🛡️</Text>
              </View>
            )}
          </View>

          <Text style={[styles.name, { color: activeColors.text }]}>{owner.name}</Text>
          <Text style={[styles.rating, { color: activeColors.accent }]}>
            ⭐ {owner.rating} Rating • ({owner.reviews} Reviews)
          </Text>

          <View style={[styles.divider, { borderBottomColor: activeColors.border }]} />

          {/* Quick Metrics */}
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.metricTitle, { color: activeColors.text }]}>{owner.responseRate}</Text>
              <Text style={[styles.metricLabel, { color: activeColors.mutedText }]}>Response Rate</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.metricTitle, { color: activeColors.text }]}>2 hrs</Text>
              <Text style={[styles.metricLabel, { color: activeColors.mutedText }]}>Avg. Reply</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.metricTitle, { color: activeColors.text }]}>8 yrs</Text>
              <Text style={[styles.metricLabel, { color: activeColors.mutedText }]}>Experience</Text>
            </View>
          </View>
        </View>

        {/* Bio / Bio Detail section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: activeColors.text }]}>About the Owner</Text>
          <Text style={[styles.bio, { color: activeColors.mutedText }]}>
            {owner.bio || 'Professional real estate partner and property manager dedicated to facilitating premium customer choices and experiences.'}
          </Text>
        </View>

        {/* Reachable Details Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Contact Details</Text>
          <View style={[styles.contactCard, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
            <Text style={[styles.contactInfo, { color: activeColors.text }]}>📞 Phone: {owner.phone}</Text>
            <Text style={[styles.contactInfo, { color: activeColors.text }]}>✉️ Email: {owner.email}</Text>
          </View>
        </View>

        {/* Direct Action Connection CTAs */}
        <View style={styles.actions}>
          <CustomButton
            title={`Message ${owner.name}`}
            variant="primary"
            onPress={() => handleContact('email')}
            style={styles.actionButton}
          />
          <CustomButton
            title={`Call Now`}
            variant="secondary"
            onPress={() => handleContact('call')}
            style={styles.actionButton}
          />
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
  profileGroup: {
    alignItems: 'center',
    marginHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.xl,
    borderRadius: theme.roundness.xl,
    borderWidth: 1,
    elevation: 2,
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: theme.spacing.md,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: theme.roundness.full,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: theme.roundness.full,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  name: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: 4,
  },
  rating: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.bold,
  },
  divider: {
    borderBottomWidth: 1,
    width: '100%',
    marginVertical: theme.spacing.lg,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
  },
  metricLabel: {
    fontSize: theme.typography.labelSmall.fontSize,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.sm,
  },
  bio: {
    fontSize: theme.typography.bodyLarge.fontSize,
    lineHeight: 24,
  },
  contactCard: {
    padding: theme.spacing.md,
    borderRadius: theme.roundness.xl,
    borderWidth: 1,
    elevation: 1,
  },
  contactInfo: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.medium,
    lineHeight: 28,
  },
  actions: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.xl,
  },
  actionButton: {
    marginTop: theme.spacing.md,
  },
});

export default OwnerDetailScreen;
