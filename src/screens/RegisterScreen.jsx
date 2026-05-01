import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';
import { theme } from '../constants/theme';
import { InputField } from '../components/InputField';
import { CustomButton } from '../components/CustomButton';

export const RegisterScreen = ({ navigation }) => {
  const { themeMode, setUser } = useContext(AppContext);
  const activeColors = colors[themeMode];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorName, setErrorName] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');

  const handleRegister = () => {
    let valid = true;
    if (!name) {
      setErrorName('Name is required');
      valid = false;
    } else {
      setErrorName('');
    }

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
    } else if (password.length < 6) {
      setErrorPassword('Minimum 6 characters');
      valid = false;
    } else {
      setErrorPassword('');
    }

    if (valid) {
      // Creates the user account successfully
      const loggedInUser = {
        id: 'user456',
        name: name,
        email: email,
      };
      setUser(loggedInUser);
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: activeColors.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={[styles.logoBadge, { backgroundColor: activeColors.secondary }]}>
          <Text style={styles.logoIcon}>📝</Text>
        </View>
        <Text style={[styles.title, { color: activeColors.text }]}>Create Account</Text>
        <Text style={[styles.subtitle, { color: activeColors.mutedText }]}>
          Register to list and book wonderful homes
        </Text>
      </View>

      <View style={styles.form}>
        <InputField
          label="Full Name"
          placeholder="John Doe"
          value={name}
          onChangeText={setName}
          error={errorName}
        />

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
          placeholder="Enter password (min 6 chars)"
          value={password}
          onChangeText={setPassword}
          error={errorPassword}
          secureTextEntry={true}
        />

        <CustomButton
          title="Sign Up"
          variant="primary"
          onPress={handleRegister}
          style={styles.actionButton}
        />
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: activeColors.mutedText }]}>
          Already have an account?{' '}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={[styles.footerLink, { color: activeColors.secondary }]}>
            Sign In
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

export default RegisterScreen;
