import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { PropertyCard } from '../components/PropertyCard';

export const WishlistScreen = ({ navigation }) => {
  const { themeMode, properties } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const wishlistedProperties = properties.filter((item) => item.isWishlisted);

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header title="Your Wishlist" subtitle="Saved rental properties" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {wishlistedProperties.length > 0 ? (
            wishlistedProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onPress={() => navigation.navigate('PropertyDetail', { property: prop })}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={{ fontSize: 52, marginBottom: theme.spacing.md }}>❤️</Text>
              <Text style={[styles.emptyTitle, { color: activeColors.text }]}>
                No Favorites Yet
              </Text>
              <Text style={[styles.emptySubtitle, { color: activeColors.mutedText }]}>
                Save houses or apartments to view them later.
              </Text>
            </View>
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
  listContainer: {
    paddingHorizontal: theme.spacing.containerMargin,
    paddingTop: theme.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyTitle: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.xs,
  },
  emptySubtitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
    lineHeight: 22,
  },
});

export default WishlistScreen;
