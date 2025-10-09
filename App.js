import React from 'react';
import { StatusBar} from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ProdutosProvider } from "./src/Context/ProdutosContext";
import {NavigationContainer} from "@react-navigation/native"
import Routes from './src/routes'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./src/pages/HomeScreen";
import ProdutosScreen from "./src/pages/ProdutoScreen"

const Tab = createBottomTabNavigator();


export default function App() {
  return (
  <ProdutosProvider>
   <NavigationContainer>
    <StatusBar backgroundColor="#38A69D" barSyle="light-content"/>
    <Routes/>
   </NavigationContainer>
  </ProdutosProvider>
  );
}