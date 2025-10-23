import { createNativeStackNavigator }  from '@react-navigation/native-stack'
import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginScreen from '../pages/LoginScreen'
import WelcomeScreen from '../pages/WelcomeScreen';
import HomeScreen from '../pages/HomeScreen'
import ProdutoScreen from '../pages/ProdutoScreen'
import UsuarioScreen from '../pages/UsuarioScreen'
import CarrinhoScreen from '../pages/CarrinhoScreen'
import Logout from '../pages/LogoutScreen';

import { CartProvider } from '../Context/CartContext';
import { UsuarioProvider } from '../Context/UsuarioContext';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function HomeDrawer() {
  
  return (
    <Drawer.Navigator
      initialRouteName="Loja"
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
      name="Loja"
      component={HomeScreen}
      />
      
      <Drawer.Screen
      name="Carrinho"
      component={CarrinhoScreen}
      />

      <Drawer.Screen 
      name="Produtos" 
      component={ProdutoScreen} 
      />

      <Drawer.Screen 
      name="Usuários" 
      component={UsuarioScreen} 
      />

      <Drawer.Screen 
      name="Sair" 
      component={Logout} 
      />
      
    </Drawer.Navigator>
  );
}


export default function Routes(){
  return(
   <CartProvider>
    <UsuarioProvider>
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
   </UsuarioProvider>
   </CartProvider>
)
}