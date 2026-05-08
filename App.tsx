// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import ManageLeadsScreen from './src/screens/ManageLeadsScreen';

export type RootStackParamList = {
  Login: undefined;
  ManageLeads: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="Login"
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ManageLeads" component={ManageLeadsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}