import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { Header } from '../components/Header';
import { InputField } from '../components/InputField';
import { CustomButton } from '../components/CustomButton';

export const PostPropertyScreen = ({ navigation }) => {
  const { themeMode, user, addPropertyListing } = useContext(AppContext);
  const activeColors = colors[themeMode];

  // Forms states
  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [price, setPrice] = useState('');
  const [beds, setBeds] = useState('');
  const [baths, setBaths] = useState('');
  const [sqft, setSqft] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Apartments');

  const [errors, setErrors] = useState({});

  if (!user) {
    // If the user isn't logged in, display the fallback with options to register or log in.
    return (
      <View style={[styles.fallbackContainer, { backgroundColor: activeColors.background }]}>
        <Header title="Post Property" />
        <View style={styles.fallbackContent}>
          <Text style={styles.fallbackIcon}>🔒</Text>
          <Text style={[styles.fallbackTitle, { color: activeColors.text }]}>
            Login Required
          </Text>
          <Text style={[styles.fallbackSubtitle, { color: activeColors.mutedText }]}>
            Create an account or sign in to start listing your properties on RentEase.
          </Text>

          <CustomButton
            title="Register Account"
            variant="primary"
            onPress={() => navigation.navigate('Register')}
            style={styles.fallbackButton}
          />
          <CustomButton
            title="Sign In"
            variant="secondary"
            onPress={() => navigation.navigate('Login')}
            style={styles.fallbackButton}
          />
        </View>
      </View>
    );
  }

  const handlePostListing = () => {
    let valid = true;
    let newErrors = {};

    if (!title) {
      newErrors.title = 'Property title is required';
      valid = false;
    }
    if (!address) {
      newErrors.address = 'Property address is required';
      valid = false;
    }
    if (!price || isNaN(price)) {
      newErrors.price = 'Valid numeric price is required';
      valid = false;
    }
    if (!beds || isNaN(beds)) {
      newErrors.beds = 'Valid numeric beds count is required';
      valid = false;
    }
    if (!baths || isNaN(baths)) {
      newErrors.baths = 'Valid numeric baths count is required';
      valid = false;
    }
    if (!sqft || isNaN(sqft)) {
      newErrors.sqft = 'Valid numeric square footage is required';
      valid = false;
    }
    if (!description) {
      newErrors.description = 'Property description is required';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      const newProperty = {
        id: `prop-${Date.now()}`,
        title,
        address,
        price: parseInt(price),
        beds: parseInt(beds),
        baths: parseFloat(baths),
        sqft: parseInt(sqft),
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=80',
        category,
        description,
        amenities: ['New Listing', 'Air Conditioning', 'Heating', 'Balcony'],
        featured: false,
        isWishlisted: false,
        owner: {
          id: user.id,
          name: user.name,
          email: user.email,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          phone: '+1 (555) 011-2233',
          rating: 5.0,
          verified: true,
        },
      };

      addPropertyListing(newProperty);
      Alert.alert('Success', 'Your property has been listed successfully!', [
        { text: 'View Home', onPress: () => navigation.navigate('HomeTab') },
      ]);

      // Reset Form fields
      setTitle('');
      setAddress('');
      setPrice('');
      setBeds('');
      setBaths('');
      setSqft('');
      setDescription('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: activeColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header title="Post Property" subtitle="List your rental home" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.formGroup}>
          <InputField
            label="Property Title"
            placeholder="E.g. Modern Suburban Penthouse"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
          />

          <InputField
            label="Address / Location"
            placeholder="E.g. 100 Main St, New York"
            value={address}
            onChangeText={setAddress}
            error={errors.address}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <InputField
                label="Price/Month ($)"
                placeholder="2500"
                value={price}
                onChangeText={setPrice}
                error={errors.price}
                keyboardType="numeric"
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <InputField
                label="Category"
                placeholder="E.g. Apartments, Condos"
                value={category}
                onChangeText={setCategory}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 6 }}>
              <InputField
                label="Beds"
                placeholder="3"
                value={beds}
                onChangeText={setBeds}
                error={errors.beds}
                keyboardType="numeric"
              />
            </View>
            <View style={{ flex: 1, marginHorizontal: 6 }}>
              <InputField
                label="Baths"
                placeholder="2"
                value={baths}
                onChangeText={setBaths}
                error={errors.baths}
                keyboardType="numeric"
              />
            </View>
            <View style={{ flex: 1, marginLeft: 6 }}>
              <InputField
                label="Sq Ft"
                placeholder="1200"
                value={sqft}
                onChangeText={setSqft}
                error={errors.sqft}
                keyboardType="numeric"
              />
            </View>
          </View>

          <InputField
            label="Description"
            placeholder="Give a detailed description of your rental home, local area, close amenities..."
            value={description}
            onChangeText={setDescription}
            error={errors.description}
            multiline={true}
            numberOfLines={4}
          />

          <CustomButton
            title="Publish Listing"
            variant="primary"
            onPress={handlePostListing}
            style={styles.actionButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  fallbackContainer: {
    flex: 1,
  },
  fallbackContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  fallbackIcon: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  fallbackTitle: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.sm,
  },
  fallbackSubtitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
    lineHeight: 22,
  },
  fallbackButton: {
    width: '100%',
    marginTop: theme.spacing.md,
  },
  formGroup: {
    paddingHorizontal: theme.spacing.containerMargin,
    paddingVertical: theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
  },
  actionButton: {
    marginTop: theme.spacing.md,
  },
});

export default PostPropertyScreen;
