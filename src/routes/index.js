import { createNativeStackNavigator }  from '@react-navigation/native-stack'
import { createDrawerNavigator } from '@react-navigation/drawer';
import welcome from '../pages/welcome'
import login from '../pages/login'
import home from '../pages/home'
import produtos from '../pages/produtos'
import usuarios from '../pages/usuarios'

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
      component={home} 
      />

      <Drawer.Screen 
      name="Produtos" 
      component={produtos} 
      />

      <Drawer.Screen 
      name="Usuarios" 
      component={usuarios} 
      />

    </Drawer.Navigator>
  );
}


export default function Routes(){
  return(
    <Stack.Navigator>
    <Stack.Screen
      name="welcome"
      component={welcome}
      options={{ headerShown: false}}
    />
    <Stack.Screen
      name="login"
      component={login}
      options={{ headerShown: false}}
    />
    <Stack.Screen
      name="home"
      component={HomeDrawer}
      options={{ headerShown: false}}
    />
    </Stack.Navigator>
  )
}