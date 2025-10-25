import React from 'react';
import { StatusBar} from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ProdutosProvider } from "./src/Context/ProdutosContext";
import {NavigationContainer} from "@react-navigation/native"
import Routes from './src/routes'
import { VendasProvider } from './src/Context/Vendascontext';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
const Tab = createBottomTabNavigator();


export default function App() {
  return (
  <ProdutosProvider>
    <VendasProvider>
   <NavigationContainer>
    <StatusBar backgroundColor="#38A69D" barStyle="light-content"/>
    <Routes/>
   </NavigationContainer>
    </VendasProvider>
  </ProdutosProvider>
  );
}