import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { HomeScreen, CalendarScreen } from '../screens';
import { theme } from '../theme';

const NotificationScreen = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderText}>Notifications</Text>
  </View>
);

const SearchScreen = () => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderText}>Search</Text>
  </View>
);

const Tab = createBottomTabNavigator();

// Custom tab bar icon component
const TabBarIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const icons: { [key: string]: string } = {
    Home: '🏠',
    Calendar: '📅',
    Notifications: '🔔',
    Search: '🔍',
  };

  return (
    <View style={[
      styles.iconContainer, 
      focused && styles.iconContainerFocused
    ]}>
      <Text style={[
        styles.iconText,
        focused && styles.iconTextFocused
      ]}>
        {icons[name] || '•'}
      </Text>
    </View>
  );
};

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => (
          <TabBarIcon name={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textLight,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerShown: false,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="Calendar" 
        component={CalendarScreen}
        options={{
          tabBarLabel: 'Calendar',
        }}
      />
      <Tab.Screen 
        name="Notifications" 
        component={NotificationScreen}
        options={{
          tabBarLabel: 'Notifications',
        }}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.colors.cardBackground,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 70,
    paddingBottom: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
  },
  tabBarLabel: {
    fontSize: theme.typography.xs,
    fontWeight: theme.typography.weights.medium,
    marginTop: theme.spacing.xs,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerFocused: {
    backgroundColor: theme.colors.primary,
  },
  iconText: {
    fontSize: 18,
    color: theme.colors.textLight,
  },
  iconTextFocused: {
    color: theme.colors.textWhite,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  placeholderText: {
    fontSize: theme.typography.xl,
    color: theme.colors.text,
    fontWeight: theme.typography.weights.medium,
  },
});