import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { BottomTabNavigator } from './src/navigation';
import { theme } from './src/theme';

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor={theme.colors.primary}
        translucent={false}
      />
      <BottomTabNavigator />
    </NavigationContainer>
  );
};

export default App;