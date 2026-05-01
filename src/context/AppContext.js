import React, { createContext, useState } from 'react';
import { properties as initialProperties } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState('light'); // 'light' or 'dark'
  const [user, setUser] = useState(null); // { id, name, email } if logged in
  const [properties, setProperties] = useState(initialProperties);

  // Toggle Theme
  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Toggle Wishlist Status
  const toggleWishlist = (propertyId) => {
    setProperties((prev) =>
      prev.map((prop) =>
        prop.id === propertyId ? { ...prop, isWishlisted: !prop.isWishlisted } : prop
      )
    );
  };

  // Add Listing (Post Property)
  const addPropertyListing = (newProperty) => {
    setProperties((prev) => [newProperty, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        themeMode,
        user,
        setUser,
        properties,
        toggleTheme,
        toggleWishlist,
        addPropertyListing,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
