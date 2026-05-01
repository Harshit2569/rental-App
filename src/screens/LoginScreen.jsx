import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { InputField } from '../components/InputField';
import { CustomButton } from '../components/CustomButton';

export const LoginScreen = ({ navigation }) => {
  const { themeMode, setUser } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');

  const handleLogin = () => {
    let valid = true;
    if (!email) {
      setErrorEmail('Email is required');
      valid = false;
    } else if (!email.includes('@')) {
      setErrorEmail('Invalid email address');
      valid = false;
    } else {
      setErrorEmail('');
    }

    if (!password) {
      setErrorPassword('Password is required');
      valid = false;
    } else {
      setErrorPassword('');
    }

    if (valid) {
      // Login successfully
      const loggedInUser = {
        id: 'user123',
        name: email.split('@')[0],
        email: email,
      };
      setUser(loggedInUser);
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    }
  };

  const handleSkip = () => {
    // Allows visiting the application without authenticated state
    setUser(null);
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: activeColors.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={[styles.logoBadge, { backgroundColor: activeColors.primary }]}>
          <Text style={styles.logoIcon}>🔑</Text>
        </View>
        <Text style={[styles.title, { color: activeColors.text }]}>Welcome Back</Text>
        <Text style={[styles.subtitle, { color: activeColors.mutedText }]}>
          Sign in to access premium home rentals
        </Text>
      </View>

      <View style={styles.form}>
        <InputField
          label="Email Address"
          placeholder="example@email.com"
          value={email}
          onChangeText={setEmail}
          error={errorEmail}
          keyboardType="email-address"
        />

        <InputField
          label="Password"
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          error={errorPassword}
          secureTextEntry={true}
        />

        <CustomButton
          title="Sign In"
          variant="primary"
          onPress={handleLogin}
          style={styles.actionButton}
        />

        <CustomButton
          title="Browse as Guest"
          variant="secondary"
          onPress={handleSkip}
          style={styles.actionButton}
        />
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: activeColors.mutedText }]}>
          Don't have an account?{' '}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={[styles.footerLink, { color: activeColors.secondary }]}>
            Register
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.containerMargin,
    paddingVertical: theme.spacing.xl,
    justifyContent: 'center',
    minHeight: theme.dimensions.height - 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: theme.roundness.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
    elevation: 3,
  },
  logoIcon: {
    fontSize: 28,
  },
  title: {
    fontSize: theme.typography.h2.fontSize,
    fontWeight: theme.typography.bold,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.bodyLarge.fontSize,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    marginBottom: theme.spacing.xl,
  },
  actionButton: {
    marginTop: theme.spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: theme.typography.bodyMedium.fontSize,
  },
  footerLink: {
    fontSize: theme.typography.bodyMedium.fontSize,
    fontWeight: theme.typography.bold,
  },
});

export default LoginScreen;
