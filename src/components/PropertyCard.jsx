import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';

export const PropertyCard = ({ property, onPress }) => {
  const { themeMode, toggleWishlist } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const handleWishlistClick = (e) => {
    // Prevent triggering card onPress when pressing the heart button
    e.stopPropagation();
    toggleWishlist(property.id);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.card,
        {
          backgroundColor: activeColors.cardBackground,
          borderWidth: 1,
          borderColor: activeColors.border,
          shadowColor: activeColors.shadowColor,
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: property.image }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={[styles.priceTag, { backgroundColor: activeColors.primary }]}>
          <Text style={styles.priceText}>${property.price}/mo</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.wishlistButton, { backgroundColor: activeColors.glass }]}
          onPress={handleWishlistClick}
        >
          <Text style={{ fontSize: 18 }}>{property.isWishlisted ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryBadge, { backgroundColor: activeColors.inputBackground }]}>
            <Text style={[styles.categoryText, { color: activeColors.secondary }]}>
              {property.category}
            </Text>
          </View>
        </View>

        <Text style={[styles.title, { color: activeColors.text }]} numberOfLines={1}>
          {property.title}
        </Text>

        <Text style={[styles.address, { color: activeColors.mutedText }]} numberOfLines={1}>
          📍 {property.address}
        </Text>

        <View style={[styles.divider, { borderBottomColor: activeColors.border }]} />

        <View style={styles.amenitiesSummary}>
          <Text style={[styles.infoText, { color: activeColors.text }]}>
            🛏️ {property.beds} Beds
          </Text>
          <Text style={[styles.infoText, { color: activeColors.text }]}>
            🚿 {property.baths} Baths
          </Text>
          <Text style={[styles.infoText, { color: activeColors.text }]}>
            📐 {property.sqft} sq ft
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.roundness.xl,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imageContainer: {
    position: 'relative',
    height: 190,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  priceTag: {
    position: 'absolute',
    bottom: theme.spacing.sm,
    left: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    borderRadius: theme.roundness.md,
  },
  priceText: {
    color: colors.light.white,
    fontWeight: theme.typography.bold,
    fontSize: theme.typography.bodyMedium.fontSize,
  },
  wishlistButton: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.md,
    width: 38,
    height: 38,
    borderRadius: theme.roundness.full,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  content: {
    padding: theme.spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: theme.spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.roundness.sm,
  },
  categoryText: {
    fontSize: theme.typography.labelSmall.fontSize,
    fontWeight: theme.typography.bold,
  },
  title: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: 2,
  },
  address: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.medium,
    marginBottom: theme.spacing.sm,
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: theme.spacing.sm,
  },
  amenitiesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoText: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.medium,
  },
});

export default PropertyCard;
