import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { CustomButton } from '../components/CustomButton';

export const PropertyDetailScreen = ({ route, navigation }) => {
  const { themeMode, toggleWishlist } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const { property } = route.params;

  const handleBooking = () => {
    Alert.alert(
      'Rental Inquiry Sent',
      `Thank you for expressing interest in ${property.title}! The property owner will contact you shortly via email/phone.`,
      [{ text: 'Great', style: 'default' }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header
        title="Home Details"
        subtitle={property.category}
        onBackPress={() => navigation.goBack()}
        rightComponent={
          <TouchableOpacity
            style={[styles.wishlistHeaderBtn, { backgroundColor: activeColors.inputBackground }]}
            onPress={() => toggleWishlist(property.id)}
          >
            <Text style={{ fontSize: 20 }}>{property.isWishlisted ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Cover Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: property.image }} style={styles.coverImage} resizeMode="cover" />
          <View style={[styles.priceTag, { backgroundColor: activeColors.primary }]}>
            <Text style={styles.priceText}>${property.price}/mo</Text>
          </View>
        </View>

        <View style={styles.detailsGroup}>
          <Text style={[styles.title, { color: activeColors.text }]}>{property.title}</Text>
          <Text style={[styles.address, { color: activeColors.mutedText }]}>📍 {property.address}</Text>

          <View style={[styles.divider, { borderBottomColor: activeColors.border }]} />

          {/* Amenities & Space Overview Grid */}
          <View style={styles.spaceRow}>
            <View style={[styles.spaceBadge, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <Text style={{ fontSize: 24, marginBottom: 4 }}>🛏️</Text>
              <Text style={[styles.spaceLabel, { color: activeColors.text }]}>{property.beds} Beds</Text>
            </View>

            <View style={[styles.spaceBadge, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <Text style={{ fontSize: 24, marginBottom: 4 }}>🚿</Text>
              <Text style={[styles.spaceLabel, { color: activeColors.text }]}>{property.baths} Baths</Text>
            </View>

            <View style={[styles.spaceBadge, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <Text style={{ fontSize: 24, marginBottom: 4 }}>📐</Text>
              <Text style={[styles.spaceLabel, { color: activeColors.text }]}>{property.sqft} sq ft</Text>
            </View>
          </View>

          {/* Description Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Description</Text>
            <Text style={[styles.description, { color: activeColors.mutedText }]}>
              {property.description}
            </Text>
          </View>

          {/* Key Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Amenities</Text>
              <View style={styles.amenitiesGrid}>
                {property.amenities.map((item, idx) => (
                  <View
                    key={idx}
                    style={[styles.amenityBadge, { backgroundColor: activeColors.inputBackground }]}
                  >
                    <Text style={[styles.amenityText, { color: activeColors.text }]}>
                      ✨ {item}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Small Owner Profile Quick-Card */}
          {property.owner && (
            <TouchableOpacity
              activeOpacity={0.9}
              style={[styles.ownerCard, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}
              onPress={() => navigation.navigate('OwnerDetail', { owner: property.owner })}
            >
              <Image source={{ uri: property.owner.avatar }} style={styles.ownerAvatar} />
              <View style={styles.ownerInfo}>
                <Text style={[styles.ownerLabel, { color: activeColors.mutedText }]}>Listed By</Text>
                <Text style={[styles.ownerName, { color: activeColors.text }]}>{property.owner.name}</Text>
                <Text style={[styles.ownerRating, { color: activeColors.accent }]}>
                  ⭐ {property.owner.rating} Rating
                </Text>
              </View>
              <Text style={[styles.ownerArrow, { color: activeColors.mutedText }]}>➔</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* Primary Action Booking CTA Button */}
      <View style={[styles.footerBtnWrapper, { backgroundColor: activeColors.cardBackground, borderTopColor: activeColors.border }]}>
        <CustomButton
          title="Rent Now"
          variant="primary"
          onPress={handleBooking}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl * 3,
  },
  wishlistHeaderBtn: {
    width: 44,
    height: 44,
    borderRadius: theme.roundness.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'relative',
    height: 260,
    width: '100%',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  priceTag: {
    position: 'absolute',
    bottom: theme.spacing.md,
    left: theme.spacing.containerMargin,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 8,
    borderRadius: theme.roundness.lg,
    elevation: 4,
  },
  priceText: {
    color: colors.light.white,
    fontWeight: theme.typography.bold,
    fontSize: theme.typography.h3.fontSize,
  },
  detailsGroup: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.bold,
    lineHeight: 30,
    marginBottom: 4,
  },
  address: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.medium,
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: theme.spacing.md,
  },
  spaceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  spaceBadge: {
    width: '31%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.roundness.xl,
    borderWidth: 1,
    elevation: 1,
  },
  spaceLabel: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.bold,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.sm,
  },
  description: {
    fontSize: theme.typography.bodyLarge.fontSize,
    lineHeight: 24,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.roundness.md,
    marginRight: 8,
    marginBottom: 8,
  },
  amenityText: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.medium,
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.roundness.xl,
    borderWidth: 1,
    elevation: 2,
    marginBottom: theme.spacing.md,
  },
  ownerAvatar: {
    width: 54,
    height: 54,
    borderRadius: theme.roundness.full,
    marginRight: theme.spacing.md,
  },
  ownerInfo: {
    flex: 1,
  },
  ownerLabel: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.medium,
  },
  ownerName: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.bold,
    marginTop: 2,
  },
  ownerRating: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.bold,
    marginTop: 2,
  },
  ownerArrow: {
    fontSize: 18,
  },
  footerBtnWrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 84,
    paddingHorizontal: theme.spacing.containerMargin,
    justifyContent: 'center',
    borderTopWidth: 1,
    elevation: 10,
  },
});

export default PropertyDetailScreen;
