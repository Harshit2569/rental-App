import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { PropertyCard } from '../components/PropertyCard';
import { categories } from '../data/mockData';

export const HomeScreen = ({ navigation }) => {
  const { themeMode, user, properties } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Filters listings dynamically
  const filteredProperties = properties.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const featuredProperties = properties.filter((item) => item.featured);

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header
        title={`Hello, ${user ? user.name : 'Guest'}! 👋`}
        subtitle="Let's find you a premium place"
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={[styles.searchInput, { color: activeColors.text }]}
            placeholder="Search city, address, or name..."
            placeholderTextColor={activeColors.mutedText}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: activeColors.text }]}>Categories</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          <TouchableOpacity
            style={[
              styles.categoryBadge,
              {
                backgroundColor: !selectedCategory ? activeColors.primary : activeColors.surface,
                borderColor: activeColors.border,
                borderWidth: 1,
              },
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[styles.categoryText, { color: !selectedCategory ? activeColors.white : activeColors.text }]}>
              All Homes
            </Text>
          </TouchableOpacity>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.title;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryBadge,
                  {
                    backgroundColor: isSelected ? activeColors.primary : activeColors.surface,
                    borderColor: activeColors.border,
                    borderWidth: 1,
                  },
                ]}
                onPress={() => setSelectedCategory(isSelected ? null : cat.title)}
              >
                <Text style={[styles.categoryText, { color: isSelected ? activeColors.white : activeColors.text }]}>
                  {cat.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Listings Carousel (only if no category filtering) */}
        {!selectedCategory && !searchQuery && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: activeColors.text }]}>
                Featured Properties
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredRow}
            >
              {featuredProperties.map((prop) => (
                <View key={prop.id} style={{ width: theme.dimensions.width * 0.75, marginRight: theme.spacing.md }}>
                  <PropertyCard
                    property={prop}
                    onPress={() => navigation.navigate('PropertyDetail', { property: prop })}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Nearby Properties Listings */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: activeColors.text }]}>
            {selectedCategory ? `${selectedCategory} Listings` : 'Recommended for You'}
          </Text>
        </View>

        <View style={styles.propertiesList}>
          {filteredProperties.length > 0 ? (
            filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onPress={() => navigation.navigate('PropertyDetail', { property: prop })}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={{ fontSize: 36, marginBottom: theme.spacing.sm }}>🏝️</Text>
              <Text style={[styles.emptyText, { color: activeColors.mutedText }]}>
                No properties matching your filter.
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    marginHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.roundness.lg,
    borderWidth: 1,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.bodyLarge.fontSize,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.typography.h3.fontSize,
    fontWeight: theme.typography.bold,
  },
  categoriesRow: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginBottom: theme.spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    borderRadius: theme.roundness.xl,
    marginRight: 10,
    elevation: 1,
  },
  categoryText: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.bold,
  },
  featuredRow: {
    paddingLeft: theme.spacing.containerMargin,
    paddingBottom: theme.spacing.sm,
  },
  propertiesList: {
    paddingHorizontal: theme.spacing.containerMargin,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.typography.bodyLarge.fontSize,
    fontWeight: theme.typography.medium,
  },
});

export default HomeScreen;
