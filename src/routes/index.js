import { createNativeStackNavigator }  from '@react-navigation/native-stack'
import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginScreen from '../pages/LoginScreen'
import WelcomeScreen from '../pages/WelcomeScreen';
import HomeScreen from '../pages/HomeScreen'
import ProdutoScreen from '../pages/ProdutoScreen'
import UsuarioScreen from '../pages/UsuarioScreen'
import CarrinhoScreen from '../pages/CarrinhoScreen'

import { CartProvider } from '../Context/CartContext';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function HomeDrawer() {
  
  return (
    <Drawer.Navigator
      initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#f1ededff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
      <Drawer.Screen
      name="Home"
      component={HomeScreen}
      />
      

      <Drawer.Screen 
      name="Produtos" 
      component={ProdutoScreen} 
      />

      <Drawer.Screen 
      name="Usuarios" 
      component={UsuarioScreen} 
      />
      
      <Drawer.Screen
      name="Carrinho"
      component={CarrinhoScreen}
      />
    </Drawer.Navigator>
  );
}


export default function Routes(){
  return(
   <CartProvider>
    <Stack.Navigator>
      <Stack.Screen
        name="welcome"
        component={WelcomeScreen}
        options={{ headerShown: false}}
      />
      <Stack.Screen
        name="login"
        component={LoginScreen}
        options={{ headerShown: false}}
      />
      <Stack.Screen
        name="home"
        component={HomeDrawer}
        options={{ headerShown: false}}
      />
      <Stack.Screen
        name="carrinho"
        component={CarrinhoScreen}
        options={{ headerShown: false}}
      />
    </Stack.Navigator>
   </CartProvider>
)
}