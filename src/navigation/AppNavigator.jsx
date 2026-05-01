import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { AppContext } from '../context/AppContext';
import { colors } from '../constants/colors';

// Auth & Stack Screens
import { SplashScreen } from '../screens/SplashScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { PropertyDetailScreen } from '../screens/PropertyDetailScreen';
import { OwnerDetailScreen } from '../screens/OwnerDetailScreen';

// Bottom Tab Screens
import { HomeScreen } from '../screens/HomeScreen';
import { BrowseScreen } from '../screens/BrowseScreen';
import { PostPropertyScreen } from '../screens/PostPropertyScreen';
import { WishlistScreen } from '../screens/WishlistScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
const BottomTabNavigator = () => {
  const { themeMode } = useContext(AppContext);
  const activeColors = colors[themeMode];

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: activeColors.cardBackground,
          borderTopColor: activeColors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: activeColors.primary,
        tabBarInactiveTintColor: activeColors.mutedText,
        tabBarIcon: ({ color, focused }) => {
          let icon = '';
          if (route.name === 'HomeTab') icon = '🏠';
          else if (route.name === 'BrowseTab') icon = '🔍';
          else if (route.name === 'PostTab') icon = '➕';
          else if (route.name === 'WishlistTab') icon = '❤️';
          else if (route.name === 'ProfileTab') icon = '👤';

          return <Text style={{ fontSize: 22, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="BrowseTab"
        component={BrowseScreen}
        options={{ title: 'Browse' }}
      />
      <Tab.Screen
        name="PostTab"
        component={PostPropertyScreen}
        options={{ title: 'Post' }}
      />
      <Tab.Screen
        name="WishlistTab"
        component={WishlistScreen}
        options={{ title: 'Wishlist' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
      <Stack.Screen name="OwnerDetail" component={OwnerDetailScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
