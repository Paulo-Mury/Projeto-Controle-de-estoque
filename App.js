import React from 'react';
import { StatusBar} from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {NavigationContainer} from "@react-navigation/native"
import Routes from './src/routes'

export default function App() {
  return (
   <NavigationContainer>
    <StatusBar backgroundColor="#38A69D" barSyle="light-content"/>
    <Routes/>
   </NavigationContainer>
  );
}