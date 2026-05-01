import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { PropertyCard } from '../components/PropertyCard';

export const BrowseScreen = ({ navigation }) => {
  const { themeMode, properties } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Filtering Logic
  const filteredProperties = properties.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.address.toLowerCase().includes(search.toLowerCase());
    const matchesMinPrice = minPrice ? item.price >= parseInt(minPrice) : true;
    const matchesMaxPrice = maxPrice ? item.price <= parseInt(maxPrice) : true;
    return matchesSearch && matchesMinPrice && matchesMaxPrice;
  });

  return (
    <View style={[styles.container, { backgroundColor: activeColors.background }]}>
      <Header title="Browse" subtitle="Explore modern rentals" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.filterSection}>
          {/* Search Field */}
          <View style={[styles.inputWrapper, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={[styles.input, { color: activeColors.text }]}
              placeholder="Search properties..."
              placeholderTextColor={activeColors.mutedText}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* Pricing Filters */}
          <View style={styles.priceFilterRow}>
            <View style={[styles.priceInputWrapper, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <Text style={[styles.currencyLabel, { color: activeColors.mutedText }]}>Min $</Text>
              <TextInput
                style={[styles.priceInput, { color: activeColors.text }]}
                placeholder="1000"
                placeholderTextColor={activeColors.mutedText}
                keyboardType="numeric"
                value={minPrice}
                onChangeText={setMinPrice}
              />
            </View>

            <View style={[styles.priceInputWrapper, { backgroundColor: activeColors.cardBackground, borderColor: activeColors.border }]}>
              <Text style={[styles.currencyLabel, { color: activeColors.mutedText }]}>Max $</Text>
              <TextInput
                style={[styles.priceInput, { color: activeColors.text }]}
                placeholder="5000"
                placeholderTextColor={activeColors.mutedText}
                keyboardType="numeric"
                value={maxPrice}
                onChangeText={setMaxPrice}
              />
            </View>
          </View>
        </View>

        {/* Listings Result Grid */}
        <View style={styles.grid}>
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
              <Text style={{ fontSize: 36, marginBottom: theme.spacing.sm }}>🏖️</Text>
              <Text style={[styles.emptyText, { color: activeColors.mutedText }]}>
                No properties matching your criteria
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
  filterSection: {
    paddingHorizontal: theme.spacing.containerMargin,
    paddingVertical: theme.spacing.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: theme.roundness.lg,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: theme.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: theme.typography.bodyLarge.fontSize,
  },
  priceFilterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    width: '48%',
    borderRadius: theme.roundness.lg,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    elevation: 1,
  },
  currencyLabel: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.semiBold,
    marginRight: 6,
  },
  priceInput: {
    flex: 1,
    fontSize: theme.typography.bodyLarge.fontSize,
  },
  grid: {
    paddingHorizontal: theme.spacing.containerMargin,
    marginTop: theme.spacing.sm,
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

export default BrowseScreen;
